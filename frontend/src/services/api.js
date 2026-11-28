
const API_BASE_URL = "http://127.0.0.1:8000";

export async function analyzeTopics(text) {
  const response = await fetch(`${API_BASE_URL}/topics/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Topic analysis failed.");
  }

  return data;
}
