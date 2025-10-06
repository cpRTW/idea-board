import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function AppPage() {
  const [ideas, setIdeas] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch ideas from backend
  const fetchIdeas = async () => {
    try {
      const res = await fetch(`${API}/ideas`);
      const data = await res.json();
      setIdeas(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  // Handle new idea submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`${API}/ideas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim().slice(0, 280) }),
      });
      if (res.ok) {
        setText("");
        fetchIdeas(); // refresh ideas
      } else {
        const errData = await res.json();
        alert(errData.error || "Failed to submit idea");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  // Handle upvote
  const handleUpvote = async (id) => {
    try {
      const res = await fetch(`${API}/ideas/${id}/upvote`, { method: "POST" });
      if (res.ok) fetchIdeas(); // refresh ideas
      else {
        const errData = await res.json();
        alert(errData.error || "Failed to upvote");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Idea Board</h1>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto mb-8 flex gap-2"
      >
        <input
          type="text"
          placeholder="Share your idea (max 280 chars)"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={280}
          className="flex-1 px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Posting..." : "Post"}
        </button>
      </form>

      {/* Ideas list */}
      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
        {ideas.length === 0 && (
          <p className="text-center text-gray-500 col-span-2">No ideas yet</p>
        )}
        {ideas.map((idea) => (
          <div
            key={idea.id}
            className="bg-white p-4 rounded shadow flex flex-col justify-between"
          >
            <p className="mb-4">{idea.text}</p>
            <div className="flex items-center justify-between">
              <button
                onClick={() => handleUpvote(idea.id)}
                className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                Upvote
              </button>
              <span className="text-gray-600">{idea.upvotes} votes</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
