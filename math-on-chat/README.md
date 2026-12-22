# Math on Chat

A simple full-stack app that uses **React (Vite)** on the frontend and **Python FastAPI** + the **Google Antigravity Python SDK** on the backend to solve addition and subtraction math problems using the BODMAS order of operations.

## Project Structure

- `backend/` — FastAPI server integrating `google-antigravity` (`POST /api/solve`, `GET /health`)
- `frontend/` — React + Vite UI with a text input field and output section

## Behavior

- **Supported operations:** Addition (`+`) and Subtraction (`-`), including brackets/parentheses using BODMAS ordering.
- **Output format:** `result: <value>` (e.g., `result: 2514`).
- **Non-math / unsupported operations:** Returns `Only addition and subtraction math problems are supported.`

## Running the Backend

Requires Python 3.10+ and a `GEMINI_API_KEY`.

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env and set your GEMINI_API_KEY
uvicorn main:app --reload --port 8000
```

## Running the Frontend

Requires Node.js and npm.

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api/*` requests to `http://localhost:8000`.
