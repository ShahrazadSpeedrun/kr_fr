import { useEffect, useState } from "react";

export default function CommentsList({ postId, onCommentAdded }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [replyError, setReplyError] = useState("");
  const [replyLoading, setReplyLoading] = useState(false);
  const [replyFocused, setReplyFocused] = useState(false);

  useEffect(() => {
    if (!postId) return;

    const fetchComments = async () => {
      try {
        const res = await fetch("http://localhost:8999/comment/get-comments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ postId }),
        });
        const data = await res.json();
        if (data.success) setComments(data.comments);
      } catch (err) {
        console.error("Failed to load comments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [postId]);

  const handleReplyClick = (commentId) => {
    setReplyingTo(commentId);
    setReplyText("");
    setReplyError("");
  };

  const fetchCommentsFromServer = async () => {
    const res = await fetch("http://localhost:8999/comment/get-comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId }),
    });
    const data = await res.json();
    return data.success ? data.comments : [];
  };

  const handleReplySubmit = async (parentId) => {
    setReplyError("");
    if (!replyText.trim()) return setReplyError("Reply cannot be empty");

    const token = localStorage.getItem("token");
    if (!token) return setReplyError("You must be logged in");

    try {
      setReplyLoading(true);
      const res = await fetch("http://localhost:8999/comment/create-comment", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: replyText, postId, parentId }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Failed to add reply");

      setReplyText("");
      setReplyingTo(null);

      const refreshedComments = await fetchCommentsFromServer();
      setComments(refreshedComments);

      onCommentAdded?.(data.comment);
    } catch (err) {
      setReplyError(err.message);
    } finally {
      setReplyLoading(false);
    }
  };

  const CommentItem = ({ comment, depth = 0 }) => (
    <div style={{ ...styles.commentWrapper, marginLeft: depth * 20 }}>
      <div style={styles.commentBox} onClick={() => handleReplyClick(comment.id)}>
        <div style={styles.commentUser}>User: {comment.username}</div>
        <div style={styles.commentDate}>{new Date(comment.created_at).toLocaleString()}</div>
        <p style={styles.commentText}>{comment.text}</p>
      </div>

      {replyingTo === comment.id && (
        <div style={{ marginTop: 6 }}>
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write your reply..."
            onFocus={() => setReplyFocused(true)}
            onBlur={() => setReplyFocused(false)}
            style={{ ...styles.textarea, border: `1px solid ${replyFocused ? "#000" : "#ccc"}` }}
          />
          {replyError && <p style={styles.replyError}>{replyError}</p>}
          <button
            onClick={() => handleReplySubmit(comment.id)}
            disabled={replyLoading}
            style={styles.replyButton}
          >
            {replyLoading ? "Sending..." : "Reply"}
          </button>
        </div>
      )}

      {comment.replies?.length > 0 &&
        comment.replies.map((reply) => (
          <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
        ))}
    </div>
  );

  if (loading) return <p>Loading comments...</p>;

  return (
    <div style={styles.container}>
      <h3 style={styles.header}>Comments ({comments.length})</h3>
      {comments.length === 0 ? (
        <p>No comments yet...</p>
      ) : (
        comments.map((comment) => <CommentItem key={comment.id} comment={comment} />)
      )}
    </div>
  );
}

const styles = {
  container: { marginTop: 20 },
  header: { marginBottom: 12 },
  commentWrapper: { marginTop: 14 },
  commentBox: {
    background: "#ffffff",
    border: "1px solid #000",
    borderRadius: 6,
    padding: "10px 12px",
    cursor: "pointer",
  },
  commentUser: { fontWeight: "bold" },
  commentDate: { fontSize: 12, opacity: 0.6 },
  commentText: { marginTop: 6, color: "#000" },
  textarea: {
    width: "100%",
    padding: 6,
    resize: "none",
    borderRadius: 6,
    outline: "none",
    color: "#000",
  },
  replyError: { color: "red", marginTop: 4 },
  replyButton: {
    marginTop: 4,
    padding: "6px 12px",
    background: "#ffffff",
    color: "#000",
    border: "1px solid #000",
    borderRadius: 6,
    cursor: "pointer",
  },
};
