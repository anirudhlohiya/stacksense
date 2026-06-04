from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import json
import re
from dotenv import load_dotenv
import os
load_dotenv()

app = FastAPI(title="StackSense API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

class ProjectInput(BaseModel):
    description: str
    project_type: str  # web, mobile, ai_ml, devops, extension
    team_size: str     # solo, small, large
    budget: str        # free, startup, funded
    timeline: str      # weekend, month, sixmonths
    priorities: list[str]  # speed, scalability, cost, simplicity

SYSTEM_PROMPT = """You are StackSense — a senior software architect with 15+ years of experience across startups and big tech. 

When given a project description, you recommend the perfect tech stack with deep reasoning.

You MUST respond ONLY with a valid JSON object. No markdown, no backticks, no preamble. Just raw JSON.

The JSON must follow this exact structure:
{
  "summary": "One sentence summary of what they're building",
  "recommended_stack": {
    "frontend": {"name": "...", "reason": "..."},
    "backend": {"name": "...", "reason": "..."},
    "database": {"name": "...", "reason": "..."},
    "hosting": {"name": "...", "reason": "..."},
    "auth": {"name": "...", "reason": "..."},
    "extras": [{"name": "...", "reason": "..."}]
  },
  "alternatives": [
    {
      "component": "Frontend",
      "alternative": "...",
      "tradeoff": "Better for X but worse for Y compared to recommended"
    }
  ],
  "cost_estimate": {
    "monthly_free_tier": "...",
    "monthly_startup": "...",
    "monthly_scaled": "...",
    "notes": "..."
  },
  "folder_structure": "paste a clean folder tree as a string using newlines and spaces",
  "scaffold_commands": ["command1", "command2", "command3"],
  "red_flags": ["warning1", "warning2"],
  "time_to_mvp": "Realistic estimate based on team size and timeline"
}

Be specific, opinionated, and practical. Don't hedge. Recommend what actually works best for their situation."""

@app.post("/analyze")
async def analyze_stack(project: ProjectInput):
    user_message = f"""
Project Description: {project.description}

Project Type: {project.project_type}
Team Size: {project.team_size}
Budget: {project.budget}
Timeline: {project.timeline}
Priorities: {', '.join(project.priorities)}

Give me the perfect tech stack for this project.
"""
    try:
        message = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        max_tokens=2000,
        messages=[
          {"role": "system", "content": SYSTEM_PROMPT},
          {"role": "user", "content": user_message}
    ]
)
        raw = message.choices[0].message.content.strip()
        raw = re.sub(r'^```json\s*', '', raw)
        raw = re.sub(r'\s*```$', '', raw)

        # Fix control characters (newlines inside JSON strings)
        raw = re.sub(r'[\x00-\x1f\x7f](?!["\[\]{},:\s])', ' ', raw)
        raw = raw.replace('\n', ' ').replace('\r', ' ').replace('\t', ' ')

        # Clean up multiple spaces
        raw = re.sub(r' +', ' ', raw)

        result = json.loads(raw)
        return result

    except json.JSONDecodeError as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse AI response: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    return {"status": "ok"}
