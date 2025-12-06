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
    <div style={styles.container}>
      <h3>Add a Comment</h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your comment..."
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ ...styles.textarea, border: `2px solid ${focused ? "#000" : "#ccc"}` }}
      />

      {error && <p style={styles.error}>{error}</p>}

      <button onClick={handleCreateComment} disabled={loading} style={styles.button}>
        {loading ? "Sending..." : "Post Comment"}
      </button>
    </div>
  );
};

export default CommentBox;

const styles = {
  container: {
    border: "1px solid #ddd",
    padding: "16px",
    borderRadius: "8px",
    marginTop: "20px",
  },
  textarea: {
    width: "100%",
    height: "70px",
    padding: "8px",
    resize: "none",
    marginBottom: "10px",
    backgroundColor: "#fff",
    color: "#000",
    borderRadius: "6px",
    outline: "none",
    transition: "border 0.2s ease",
  },
  error: {
    color: "red",
    marginBottom: "10px",
  },
  button: {
    background: "#ffffffff",
    color: "#000000ff",
    padding: "8px 14px",
    borderRadius: "6px",
    border: "1px solid",
    cursor: "pointer",
  },
};
