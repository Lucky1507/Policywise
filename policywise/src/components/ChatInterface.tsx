"use client";

import { useState, useEffect, useRef } from 'react';
import { Minus, X, Mic, MicOff, ArrowRight, PhoneOff } from 'lucide-react';
import Image from 'next/image';
import { startAudioRecorderWorklet, stopMicrophone } from '@/lib/audio/audio-recorder';
import { startAudioPlayerWorklet, sendPCMToPlayerNode } from '@/lib/audio/audio-player';
//change 1
import InsurancePlanCard, { Plan } from './InsurancePlanCard';
import ListeningUI from './ListeningUI';

//chamge 2
type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  planCard?: Plan; // This now uses the correct type from InsurancePlanCard.tsx
};

type ChatInterfaceProps = {
  onClose: () => void;
};

const ChatInterface = ({ onClose }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! 👋 Welcome to Policywise. I'm here to help. How can I assist you today?",
      sender: 'bot'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isBotSpeaking, setIsBotSpeaking] = useState(false);

  const socketRef = useRef<WebSocket | null>(null);
  const audioRecorderRef = useRef<{ node: AudioWorkletNode, context: AudioContext } | null>(null);
  const audioPlayerRef = useRef<{ node: AudioWorkletNode, context: AudioContext } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const partialBotMessageRef = useRef('');
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  

  const connect = (isAudio: boolean, onOpenCallback?: () => void) => {
    if (socketRef.current) {
      socketRef.current.onclose = null;
      socketRef.current.close();
    }
    const sessionId = Math.random().toString(36).substring(2, 12);
    const wsUrl = `ws://localhost:8000/ws/${sessionId}?is_audio=${isAudio}`;
    const ws = new WebSocket(wsUrl);
    socketRef.current = ws;

    ws.onopen = () => {
      console.log(`[WebSocket] Connected in ${isAudio ? 'AUDIO' : 'TEXT'} mode.`);
      setIsConnected(true);
      if (onOpenCallback) onOpenCallback();
    };

    // --- CHANGE 3 of 4: ADD A NEW 'CASE' TO THE ONMESSAGE HANDLER ---
    ws.onmessage = async (event) => {
      console.log("RAW MESSAGE FROM SERVER:", event.data);
      if (loadingTimeoutRef.current) clearTimeout(loadingTimeoutRef.current);
      setIsLoading(false);
      const serverMessage = JSON.parse(event.data);

      switch (serverMessage.type) {
        case 'text':
          const newText = serverMessage.data;
          if (newText.trim() === '...') {
            console.log("[Frontend] Ignored 'thinking' message from agent.");
            return; // Exit the function
          }
          setMessages(prevMessages => {
            const lastMessage = prevMessages[prevMessages.length - 1];
             if (lastMessage?.sender === 'bot') {
              const updatedMessages = [...prevMessages];
              updatedMessages[updatedMessages.length - 1].text = serverMessage.data;
              return updatedMessages;
            } 
             else {
              return [
                ...prevMessages, 
                { id: Date.now(), text: serverMessage.data, sender: 'bot' }
              ];
            }
          });
          break;

        case 'audio':
          if (!audioPlayerRef.current?.node) {
            console.warn("[AudioPlayer] Player not ready, discarding audio chunk.");
            return;
          }
          setIsBotSpeaking(true);
          sendPCMToPlayerNode(serverMessage.data, audioPlayerRef.current.node);
          break;
        
        case 'display_plan_card':
          console.log("[Frontend] Displaying plan card:", serverMessage.data);
          console.log("SUCCESS: Received plan card data from backend!", serverMessage.data);
          
          // Clean up any audio states
          setIsRecording(false);
          setIsBotSpeaking(false);
          
          // Add only the card to messages
          setMessages(prev => [
              ...prev,
              {
                  id: Date.now(),
                  text: "", // No text message
                  sender: 'bot',
                  planCard: serverMessage.data
              }
          ]);
          
          // Switch to text mode if in voice
          if (isRecording) {
              setTimeout(() => connect(false), 100);
          }
          break;

        case 'system':
          if (serverMessage.turn_complete) {
            console.log("[SYSTEM] Turn complete received from backend.");
            partialBotMessageRef.current = '';
            setIsBotSpeaking(false);
          }
          break;
      }
    };

    ws.onclose = (event) => {
      console.log(`[WebSocket] Closed. Code: ${event.code}`);
      setIsConnected(false);
    };
    ws.onerror = (error) => console.error("[WebSocket] Error:", error);
  };

  useEffect(() => {
    const initializePlayer = async () => {
      try {
        const [playerNode, playerCtx] = await startAudioPlayerWorklet();
        audioPlayerRef.current = { node: playerNode, context: playerCtx };
      } catch (e) {
        console.error("Failed to initialize audio player:", e);
      }
    };
    initializePlayer();
    connect(false);

    return () => {
      if (socketRef.current) socketRef.current.close();
      if (audioRecorderRef.current) audioRecorderRef.current.context.close();
      if (audioPlayerRef.current) audioPlayerRef.current.context.close();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && socketRef.current && isConnected) {
      setMessages(prev => [...prev, { id: Date.now(), text: inputValue, sender: 'user' }]);
      socketRef.current.send(JSON.stringify({ type: "text", data: inputValue }));
      setIsLoading(true);
      setInputValue('');
    }
  };


  // This function is now the single source of truth for switching between audio and text modes.
  const handleToggleRecording = async () => {
    if (audioPlayerRef.current && audioPlayerRef.current.context.state === 'suspended') {
      await audioPlayerRef.current.context.resume();
    }

    if (isRecording) {
      // --- STOP RECORDING ---
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.send(JSON.stringify({ type: "audio_end" }));
        console.log("[WebSocket] Sent audio_end signal.");
      }
      if (audioRecorderRef.current) {
        stopMicrophone();
        await audioRecorderRef.current.context.close();
        audioRecorderRef.current = null;
      }
      setIsRecording(false);
      
      // CRITICAL: After stopping audio, immediately and reliably
      // switch back to a text-mode connection.
      console.log("[SYSTEM] User stopped recording. Reconnecting in TEXT mode.");
      connect(false);

    } else {
      // --- START RECORDING ---
      const startRecordingFlow = async () => {
        try {
          const audioHandler = (messageJSON: string) => {
            if (socketRef.current?.readyState === WebSocket.OPEN) {
              socketRef.current.send(messageJSON);
            }
          };
          const [recorderNode, recorderCtx] = await startAudioRecorderWorklet(audioHandler);
          audioRecorderRef.current = { node: recorderNode, context: recorderCtx };
          setIsRecording(true);

          // --- START: THIS IS THE NEW CODE BLOCK TO ADD ---
          if (socketRef.current?.readyState === WebSocket.OPEN) {
            console.log("[SYSTEM] Sending auto-greeting command to backend.");
            socketRef.current.send(JSON.stringify({ 
              type: "system", 
              action: "start_greeting" 
            }));
          }
          // --- END: NEW CODE BLOCK ---

        } catch (error) {
          console.error("Failed to start audio recording:", error);
          alert("Could not access microphone.");
        }
      };
      connect(true, startRecordingFlow);
    }
  };
  
  return (

    <div className="w-full h-full bg-white rounded-[10px] border-2 border-[#0A1D5E] justify-center flex flex-col">
      <header className="flex items-center justify-between p-4 border-b-2 border-[#0A1D5E] flex-shrink-0">
        <div className="flex items-center gap-3">
            <Image src="/logo-icon-c1.png" alt="Policywise Logo" width={32} height={32} />
            <span className="font-bold font-Urbanist text-[#0A1D5E]">Policywise Service Agent</span>
        </div>
        <div className="flex items-center gap-4 text-[#1E3A8A]">
            <button><Minus size={20} /></button>
            <button onClick={onClose} className = "cursor-pointer"><X size={20} /></button>  
        </div>
      </header>
       {/* --- CHANGE 4 of 4: UPDATE THE JSX TO RENDER THE CARD --- */}
      <div className="flex-grow p-4 space-y-4 overflow-y-auto">
  {isRecording ? (
    // If recording, show the new Listening UI
    <ListeningUI />
  ) : (
    // Otherwise, show the normal chat messages
    <>
      {messages.map((msg) => (
        <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
          {msg.sender === 'bot' && (
            <div className="bg-[#0A1D5E24] rounded-full p-0 flex-shrink-0 flex items-center justify-center mt-1">
              <Image src="/logo-icon-c2.png" alt="Policywise Logo" width={30} height={30} />
            </div>
          )}
          <div className="flex flex-col items-start gap-2">
              {msg.text && (
              <div className={`p-3 rounded-lg max-w-sm break-words ${msg.sender === 'bot' ? 'bg-gray-100 text-gray-800' : 'bg-[#FF6B0014] text-gray-800'}`}>
                <p className="font-Inter text-sm whitespace-pre-wrap">{msg.text}</p>
              </div>
            )}
            {msg.planCard && <InsurancePlanCard plan={msg.planCard} />}
          </div>
        </div>
      ))}
      {isLoading && !isBotSpeaking && (
          <div className="flex items-start gap-3">
              <div className="bg-[#0A1D5E24] rounded-full p-0 flex-shrink-0 flex items-center justify-center mt-1">
                  <Image src="/logo-icon-c2.png" alt="Policywise Logo" width={30} height={30} />
              </div>
              <div className="bg-gray-100 p-3 rounded-lg flex items-center space-x-1.5">
                  <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></span>
              </div>
          </div>
      )}
      <div ref={messagesEndRef} />
    </>
  )}
</div>

      <footer className="flex items-center gap-3 p-4 border-t-2 border-[#0A1D5E] flex-shrink-0">
  {isRecording ? (
    // --- FOOTER for Listening Mode ---
    <div className="w-full flex justify-between items-center">
      <button className="p-3 rounded-full text-gray-400 cursor-not-allowed">
        {/* Placeholder to keep spacing, you can put another icon here if you want */}
        <div style={{ width: '20px', height: '20px' }}></div> 
      </button>
      <span className="text-gray-400 tracking-[0.2em]">............</span>
      <button 
        onClick={handleToggleRecording}
        className="cursor-pointer p-3 rounded-full text-white bg-red-500 hover:bg-red-600"
      >
        <PhoneOff size={20} />
      </button>
    </div>
  ) : (
    // --- FOOTER for Chat Mode (Your Original Footer) ---
    <>
      <button 
        onClick={handleToggleRecording}
        className="p-3 rounded-full text-white bg-blue-600 hover:bg-blue-700"
      >
        <Mic size={20} />
      </button>
      <form onSubmit={handleSendMessage} className="flex-grow flex items-center border-2 border-[#0A1D5E] rounded-full p-1">
        <input
          type="text"
          placeholder={isConnected ? "Type your message..." : "Connecting..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={!isConnected}
          className="w-full bg-transparent px-3 py-1 focus:outline-none text-gray-700 disabled:opacity-50"
        />
        <button 
          type="submit" 
          disabled={!inputValue.trim()}
          className="bg-[#1E3A8A] rounded-full p-2 text-white hover:bg-blue-800 mr-1 disabled:bg-gray-400"
        >
          <ArrowRight size={20} />
        </button>
      </form>
    </>
  )}
</footer>
    </div>
  );
};

export default ChatInterface;