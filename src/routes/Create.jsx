import React, { useState } from "react";
import Navbar from "./Navbar";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [titleFocused, setTitleFocused] = useState(false);
  const [descFocused, setDescFocused] = useState(false);

  const handleCreatePost = async () => {
    setError("");
    if (!title.trim() || !description.trim()) {
      return setError("Title and description cannot be empty");
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:8999/post/create-post", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to create post");

      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div  id="create">
      <Navbar />

      <div style={styles.container}>
        <h2>Create a New Post</h2>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setTitleFocused(true)}
          onBlur={() => setTitleFocused(false)}
          style={{ ...styles.input, border: `1px solid ${titleFocused ? "#000" : "#ccc"}` }}
        />

        <textarea
          placeholder="Post description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onFocus={() => setDescFocused(true)}
          onBlur={() => setDescFocused(false)}
          style={{ ...styles.textarea, border: `1px solid ${descFocused ? "#000" : "#ccc"}` }}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button onClick={handleCreatePost} disabled={loading} style={styles.button}>
          {loading ? "Creating..." : "Create Post"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "600px",
    margin: "40px auto",
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "6px",
    color: "#000",
    outline: "none",
  },
  textarea: {
    width: "100%",
    height: "120px",
    padding: "8px",
    borderRadius: "6px",
    color: "#000",
    resize: "none",
    outline: "none",
    marginBottom: "10px",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  button: {
    marginTop: "15px",
    background: "#ffffff",
    color: "#000",
    padding: "10px 16px",
    border: "1px solid #000",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
