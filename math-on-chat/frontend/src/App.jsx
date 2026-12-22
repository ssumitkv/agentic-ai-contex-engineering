import { useState } from "react";
import "./App.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const EXAMPLES = [
  "add this numbers= 4,123,45,2342",
  "subtract 100, 25, 10",
  "50 + (20 - 5) - 10",
];

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isMath, setIsMath] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) {
      setError("Please enter a math problem first.");
      return;
    }

    setLoading(true);
    setError("");
    setOutput("");
    setIsMath(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/solve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.detail || `Request failed with status ${response.status}`);
      }

      setOutput(data.output);
      setIsMath(Boolean(data.is_math));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reach the backend server. Make sure FastAPI is running on port 8000."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <section className="card">
        <header className="header">
          <h1>Math on Chat</h1>
          <p className="subtitle">
            Powered by FastAPI &amp; Antigravity AI &middot; Supports addition and subtraction (BODMAS)
          </p>
        </header>

        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="math-input" className="label">
            Enter your math problem
          </label>
          <textarea
            id="math-input"
            className="textarea"
            rows={3}
            placeholder="e.g. add this numbers= 4,123,45,2342"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />

          <div className="examples">
            <span className="examples-label">Try:</span>
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                className="chip"
                onClick={() => {
                  setInput(example);
                  setError("");
                }}
                disabled={loading}
              >
                {example}
              </button>
            ))}
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Solving..." : "Solve"}
          </button>
        </form>

        <section className="output-section" aria-live="polite">
          <h2 className="output-heading">Output</h2>

          {error ? (
            <div className="output-box output-error">{error}</div>
          ) : output ? (
            <div className={`output-box ${isMath ? "output-success" : "output-warning"}`}>
              {output}
            </div>
          ) : (
            <div className="output-box output-placeholder">
              {loading ? "Waiting for Antigravity response..." : "Your result will appear here."}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
