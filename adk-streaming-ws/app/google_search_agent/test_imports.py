# test_imports.py
import sys
print("Python version:", sys.version)

try:
    print("Testing imports...")
    
    print("1. Importing os...")
    import os
    print("✓ os imported")
    
    print("2. Importing dotenv...")
    from dotenv import load_dotenv
    print("✓ dotenv imported")
    
    print("3. Importing fastapi...")
    from fastapi import FastAPI
    print("✓ fastapi imported")
    
    print("4. Importing google.genai...")
    from google.genai.types import Part, Content, Blob
    print("✓ google.genai imported")
    
    print("5. Importing google.adk...")
    from google.adk.runners import InMemoryRunner
    from google.adk.agents import LiveRequestQueue
    from google.adk.agents.run_config import RunConfig, StreamingMode
    print("✓ google.adk imported")
    
    print("6. Importing google_search_agent...")
    from google_search_agent.agent import root_agent
    print("✓ google_search_agent imported")
    
    print("All imports successful!")

except ImportError as e:
    print(f"❌ Import error: {e}")
    print(f"Module not found: {e.name}")