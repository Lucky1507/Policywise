from google.adk.agents import Agent
from google.adk.tools import google_search
from .promts import INSTRUCTION
from .tools.tools import get_policy_services


root_agent = Agent(
   name="google_search_agent",
   model="gemini-2.5-flash", 
   description="Agent to answer questions using Google Search.",
   instruction=INSTRUCTION,

   tools=[
      google_search,
      get_policy_services
    ],
)
