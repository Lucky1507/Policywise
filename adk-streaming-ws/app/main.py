import os
import json
import asyncio
import base64
import warnings
import traceback
import re
from typing import Optional
from pathlib import Path
from dotenv import load_dotenv

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from google.genai.types import Part, Content, Blob
from google.adk.runners import InMemoryRunner
from google.adk.agents import LiveRequestQueue
from google.adk.agents.run_config import RunConfig, StreamingMode

# Make sure this import path is correct
from app.google_search_agent.agent import root_agent
from websockets.exceptions import ConnectionClosedError

warnings.filterwarnings("ignore", category=UserWarning, module="pydantic")

from pathlib import Path

dotenv_path = Path(__file__).resolve().parent / ".env"

print("=" * 50)
print("Current Working Directory:", os.getcwd())
print("main.py Location:", Path(__file__).resolve())
print(".env Path:", dotenv_path)
print(".env Exists:", dotenv_path.exists())

load_dotenv(dotenv_path)

print("GOOGLE_API_KEY:", os.getenv("GOOGLE_API_KEY"))
print("GOOGLE_GENAI_USE_VERTEXAI:", os.getenv("GOOGLE_GENAI_USE_VERTEXAI"))
print("=" * 50)

APP_NAME = "ADK Streaming"
ALLOWED_ORIGINS = ["http://localhost:3000"]

app = FastAPI()
STATIC_DIR = Path("static")
if STATIC_DIR.exists():
    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


# --------------------------
# Create Agent Session
# --------------------------
async def start_agent_session(user_id: str, is_audio: bool):
    runner = InMemoryRunner(app_name=APP_NAME, agent=root_agent)
    session = await runner.session_service.create_session(app_name=APP_NAME, user_id=user_id)
    response_modalities = ["TEXT", "AUDIO"] if is_audio else ["TEXT"]

    run_config = RunConfig(
        response_modalities=response_modalities,
        streaming_mode=StreamingMode.BIDI
    )

    live_request_queue = LiveRequestQueue()
    live_events = runner.run_live(
        session=session,
        live_request_queue=live_request_queue,
        run_config=run_config
    )

    return live_events, live_request_queue


# --------------------------
# Agent → Client Messaging
# --------------------------
async def agent_to_client_messaging(websocket: WebSocket, live_events, is_audio: bool):
    try:
        async for event in live_events:
            message_to_send = None

            if event.turn_complete or event.interrupted:
                message_to_send = {"type": "system", "turn_complete": event.turn_complete}

            elif event.content and event.content.parts:
                part = event.content.parts[0]
                
                # Check for display card JSON first
                if getattr(part, "text", None):
                    response_text = part.text.strip()
                    
                    # Try to detect and parse display card JSON
                    display_card_data = await detect_display_card(response_text, is_audio)
                    if display_card_data:
                        await websocket.send_json({
                            "type": "display_plan_card",
                            "data": display_card_data
                        })
                        await websocket.send_json({
                            "type": "system",
                            "turn_complete": True
                        })
                        continue  # Skip further processing for this event
                
                # Handle regular audio responses
                elif getattr(part, "inline_data", None) and part.inline_data.mime_type.startswith("audio/"):
                    message_to_send = {
                        "type": "audio",
                        "data": base64.b64encode(part.inline_data.data).decode("ascii")
                    }
                
                # Handle regular text responses
                elif getattr(part, "text", None):
                    response_text = part.text.strip()
                    if response_text and response_text != "...":
                        message_to_send = {"type": "text", "data": response_text}

            if message_to_send:
                await websocket.send_json(message_to_send)

    except (WebSocketDisconnect, ConnectionClosedError):
        print("Agent->Client task closing gracefully.")
    except Exception:
        print(f"Agent->Client error: {traceback.format_exc()}")


async def detect_display_card(response_text: str, is_audio: bool) -> Optional[dict]:
    """
    Detect and parse display card JSON from agent response
    Returns None if no display card found, otherwise returns card data
    """
    if not response_text or response_text == "...":
        return None
    
    try:
        # Method 1: Try direct JSON parsing (for voice mode pure JSON)
        if is_audio:
            try:
                data = json.loads(response_text)
                if "display_plan_card" in data:
                    return data["display_plan_card"]
            except json.JSONDecodeError:
                pass  # Not pure JSON, try embedded JSON
        
        # Method 2: Try embedded JSON extraction (for text mode)
        if "display_plan_card" in response_text:
            json_start = response_text.find("{")
            json_end = response_text.rfind("}") + 1
            if json_start != -1 and json_end != -1:
                json_str = response_text[json_start:json_end]
                data = json.loads(json_str)
                if "display_plan_card" in data:
                    return data["display_plan_card"]
        
        # Method 3: Check for any JSON structure that might contain display card
        json_patterns = [r'\{.*"display_plan_card".*\}', r'\{.*"plan".*\}', r'\{.*"card".*\}']
        for pattern in json_patterns:
            match = re.search(pattern, response_text, re.DOTALL)
            if match:
                try:
                    data = json.loads(match.group())
                    if "display_plan_card" in data:
                        return data["display_plan_card"]
                    # Also check for other possible keys
                    for key in data.keys():
                        if "plan" in key.lower() or "card" in key.lower():
                            return data[key]
                except json.JSONDecodeError:
                    continue
    
    except Exception as e:
        print(f"Display card detection error: {e}")
        return None
    
    return None


# --------------------------
# Client → Agent Messaging
# --------------------------
async def client_to_agent_messaging(websocket: WebSocket, live_request_queue: LiveRequestQueue, is_audio: bool):
    try:
        while True:
            message = await websocket.receive()

            if message.get("type") == "websocket.disconnect":
                break

            if "text" in message:
                msg_data = json.loads(message["text"])
                message_type = msg_data.get("type")

                user_content = None

                if message_type == "system" and msg_data.get("action") == "start_greeting":
                    user_content = "<CONVERSATION_START>"
                elif message_type == "text":
                    user_content = msg_data.get("data", "")

                if user_content:
                    # SIMPLIFIED: Short system instructions to avoid WebSocket payload issues
                    if is_audio:
                        system_instruction = "VOICE_MODE: Return pure JSON for display_plan_card, audio for other responses."
                    else:
                        system_instruction = "TEXT_MODE: Generate text responses."
                    
                    print(f"[BACKEND] Sending to agent. System Instruction: '{system_instruction}', User Content: '{user_content}'")

                    live_request_queue.send_content(
                        Content(
                            role="user",
                            parts=[
                                Part(text=system_instruction),
                                Part(text=user_content)
                            ]
                        )
                    )

                elif message_type == "audio_end":
                    print("[CLIENT → AGENT] Received audio_end signal.")
                    live_request_queue.close()

                elif msg_data.get("mime_type") == "audio/pcm":
                    audio_b64 = msg_data.get("data", "")
                    if audio_b64:
                        live_request_queue.send_realtime(
                            Blob(data=base64.b64decode(audio_b64), mime_type="audio/pcm")
                        )

    except WebSocketDisconnect:
        print("Client->Agent task closing due to abrupt WebSocketDisconnect.")
    except asyncio.CancelledError:
        print("Client->Agent task closing gracefully.")
    except Exception:
        print(f"Unexpected error in client_to_agent_messaging: {traceback.format_exc()}")


# --------------------------
# WebSocket Endpoint
# --------------------------
@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str, is_audio: str = "false"):
    origin = websocket.headers.get("origin")
    if origin not in ALLOWED_ORIGINS:
        await websocket.close(code=1008)
        return

    await websocket.accept(headers=[(b"access-control-allow-origin", origin.encode())])
    print(f"Client #{user_id} connected from {origin}, audio mode: {is_audio}")

    agent_listener_task = None
    client_handler_task = None

    try:
        is_audio_bool = is_audio.lower() == "true"
        live_events, live_request_queue = await start_agent_session(user_id, is_audio_bool)

        agent_listener_task = asyncio.create_task(
            agent_to_client_messaging(websocket, live_events, is_audio_bool)
        )
        client_handler_task = asyncio.create_task(
            client_to_agent_messaging(websocket, live_request_queue, is_audio_bool)
        )

        await asyncio.gather(agent_listener_task, client_handler_task)

    except WebSocketDisconnect:
        print(f"Client #{user_id} disconnected gracefully.")
    except Exception as e:
        print(f"An unexpected error occurred for user #{user_id}: {e}")
        traceback.print_exc()
    finally:
        print(f"Cleaning up for client #{user_id}")

        if agent_listener_task and not agent_listener_task.done():
            agent_listener_task.cancel()
        if client_handler_task and not client_handler_task.done():
            client_handler_task.cancel()

        if 'live_request_queue' in locals() and live_request_queue:
            live_request_queue.close()

        print(f"Cleanup complete for client #{user_id}")