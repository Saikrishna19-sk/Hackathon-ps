

import { useState } from "react";
import { analyzeTopics } from "../services/api";

export default function Materials() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!text.trim()) {
      setError("Please paste your study material first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await analyzeTopics(text);
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-3xl font-bold">Study Materials</h1>
        <p className="mb-6 text-slate-400">
          Paste your syllabus, textbook notes, or study material.
        </p>

        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Example: Chapter 1: Introduction..."
          className="min-h-64 w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-white outline-none focus:border-blue-500"
        />

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-slate-400">
            {text.length} characters
          </span>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze Topics"}
          </button>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-900/40 p-3 text-red-300">
            {error}
          </p>
        )}

        {result && (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-5">
            <h2 className="mb-3 text-xl font-semibold">
              Analysis Results
            </h2>

            <p className="mb-4 text-slate-300">
              Topics found: {result.total_topics} | Text chunks:{" "}
              {result.total_chunks}
            </p>

            {result.topics.length > 0 ? (
              <ul className="space-y-2">
                {result.topics.map((topic, index) => (
                  <li
                    key={`${topic.name}-${index}`}
                    className="rounded-lg bg-slate-800 p-3"
                  >
                    {topic.name}
                    <span className="ml-2 text-sm text-slate-400">
                      {topic.status}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-slate-400">
                No headings detected. Try including headings such as
                "Chapter 1: Introduction".
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

