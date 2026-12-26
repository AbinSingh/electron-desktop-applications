
"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult("");

    try {
      const response = await fetch("/api/uppercase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: input })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setResult(data.result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      maxWidth: "650px",
      margin: "100px auto",
      padding: "20px",
      fontFamily: "Arial"
    }}>
      <h1>String Transformer</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your string"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          style={{ padding: "12px 24px" }}
        >
          {loading ? "Processing..." : "Convert to Uppercase"}
        </button>
      </form>

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h3>Backend Response</h3>
          <p>{result}</p>
        </div>
      )}
    </main>
  );
}
