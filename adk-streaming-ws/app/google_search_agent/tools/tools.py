import json
from typing import Optional
from .tool_base import Tool
from ..dummy_data import POLICY_SERVICES  # Import our dummy data


# Define the tool function
def get_policy_services(category: Optional[str] = None) -> str:
    """
    Retrieves a list of available insurance policy services.
    If a category (like 'Health', 'Auto', or 'Travel') is specified, it filters the results.
    Otherwise, it returns all available services.
    The response is a JSON string.
    """
    print(f"TOOL CALLED: get_policy_services(category='{category}')")

    if category:
        # Filter the services based on the category provided by the LLM
        filtered_services = [
            service for service in POLICY_SERVICES
            if category.lower() in service["category"].lower()
        ]
        if not filtered_services:
            return json.dumps({
                "status": "not_found",
                "message": f"Sorry, I couldn't find any policies in the '{category}' category."
            })
        return json.dumps(filtered_services)

    # If no category is specified, return all services
    return json.dumps(POLICY_SERVICES)


# Register the function as an ADK Tool
get_policy_services_tool = Tool(
    name="get_policy_services",
    description=(
        "Use this tool to get information about available insurance policy services. "
        "You can filter by category such as 'Health', 'Auto', or 'Travel'."
    ),
    
func=get_policy_services,
)
