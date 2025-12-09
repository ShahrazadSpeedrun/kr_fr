import React, { useState } from "react";

const CommentBox = ({ postId, onCommentCreated }) => {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleCreateComment = async () => {
    setError("");
    if (!text.trim()) return setError("Comment cannot be empty");

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8999/comment/create-comment", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, postId, parentId: null }),
      });

      const data = await res.json();

      if (!data.success) throw new Error(data.message || "Failed to add comment");

      setText("");
      onCommentCreated?.(data.comment);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-300 rounded-lg p-4 mt-5 bg-white">
      <h3 className="text-lg font-semibold mb-2 text-black">Add a Comment</h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your comment..."
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full p-2 h-20 mb-2 rounded-md bg-white text-black border transition duration-200 outline-none resize-none ${
          focused ? "border-black" : "border-gray-300"
        }`}
      />

      {error && <p className="text-red-600 mb-2 text-sm">{error}</p>}

      <button
        onClick={handleCreateComment}
        disabled={loading}
        className={`px-4 py-2 rounded-md border border-black transition font-semibold ${
          loading
            ? "bg-gray-200 text-gray-600 cursor-not-allowed"
            : "bg-white text-black hover:bg-gray-100 active:bg-gray-200"
        }`}
      >
        {loading ? "Sending..." : "Post Comment"}
      </button>
    </div>
  );
};

export default CommentBox;
