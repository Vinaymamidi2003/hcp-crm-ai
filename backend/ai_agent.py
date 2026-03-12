from langgraph.graph import StateGraph

from tools import (
    log_interaction,
    edit_interaction,
    summarize_interaction,
    detect_sentiment,
    suggest_followup
)

class AgentState(dict):
    pass


def agent_logic(state: AgentState):

    text = state["input"]

    summary = summarize_interaction(text)
    sentiment = detect_sentiment(text)
    followup = suggest_followup(text)

    state["summary"] = summary
    state["sentiment"] = sentiment
    state["followup"] = followup

    return state


def build_agent():

    workflow = StateGraph(AgentState)

    workflow.add_node("agent", agent_logic)

    workflow.set_entry_point("agent")

    return workflow.compile()