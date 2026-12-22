# agentic-ai-contex-engineering

A collection of hands-on projects built while learning **Agentic AI** and **Context Engineering**.

## Projects

### 1. [Math on Chat](./math-on-chat/)

A full-stack app that uses **React (Vite)** on the frontend and **Python FastAPI** + the **Google Antigravity Python SDK** on the backend to solve addition and subtraction math problems using BODMAS ordering.

- **Stack:** React 19, Vite 6, FastAPI, Pydantic, `google-antigravity`
- **Backend endpoints:** `POST /api/solve`, `GET /health`
- **Behavior:**
  - Supports addition (`+`) and subtraction (`-`), including parentheses/brackets using BODMAS order of operations.
  - Returns results in the format `result: <value>` (e.g., `result: 2514`).
  - Rejects non-math or unsupported operations with `Only addition and subtraction math problems are supported.`
- **Setup & Usage:** See [math-on-chat/README.md](./math-on-chat/README.md).

## Repository Structure

```text
.
├── LICENSE
├── README.md
└── math-on-chat/
    ├── backend/    # FastAPI server + google-antigravity SDK
    ├── frontend/   # React + Vite web UI
    └── README.md
```

## License

See [LICENSE](./LICENSE) for details.