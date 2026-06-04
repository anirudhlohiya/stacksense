# StackSense 🧠

> Describe your idea. Get your perfect tech stack — recommended by AI like a senior architect.

## What it does

StackSense takes your project description + constraints and returns:
- ✅ Recommended stack (per component with reasoning)
- ⚖️ Alternatives & tradeoffs
- 💰 Cost estimates (free / startup / scaled)
- 📁 Folder structure
- 🚀 Scaffold commands to start in 5 mins
- ⚠️ Red flags to watch out for

Supports: Web Apps, Mobile Apps, AI/ML, DevOps/Infra, Browser Extensions

---

## Setup

### Prerequisites
- Node.js 18+
- Python 3.10+
- Anthropic API key → https://console.anthropic.com

---

### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# Run
uvicorn main:app --reload --port 8000
```

Backend runs at: http://localhost:8000

---

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Run
npm run dev
```

Frontend runs at: http://localhost:5173

---

## Deployment

### Frontend → Vercel
```bash
npm install -g vercel
cd frontend
vercel
```

### Backend → Render
1. Push to GitHub
2. New Web Service on Render
3. Build: `pip install -r requirements.txt`
4. Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add `ANTHROPIC_API_KEY` env var

### Connect them
In `frontend/vite.config.js`, update the proxy target to your Render URL for production builds.

Or set `VITE_API_URL` env var in Vercel pointing to your Render backend.

---

## Tech Stack (StackSense built with StackSense 😄)

- **Frontend**: React + Vite
- **Backend**: FastAPI + Python
- **AI**: Claude Sonnet via Anthropic API
- **Deploy**: Vercel + Render

---

Built for Mind the Product — World Product Day Hackathon 2026
