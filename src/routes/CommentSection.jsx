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
    <div className={`mt-4`} style={{ marginLeft: depth * 20 }}>
      <div
        className="bg-white border border-black rounded-md p-3 cursor-pointer hover:bg-gray-50 transition"
        onClick={() => handleReplyClick(comment.id)}
      >
        <div className="font-bold text-black">User: {comment.username}</div>
        <div className="text-xs text-gray-500">
          {new Date(comment.created_at).toLocaleString()}
        </div>
        <p className="mt-2 text-black">{comment.text}</p>
      </div>

      {replyingTo === comment.id && (
        <div className="mt-2">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write your reply..."
            onFocus={() => setReplyFocused(true)}
            onBlur={() => setReplyFocused(false)}
            className={`w-full p-2 rounded-md resize-none outline-none text-black border transition duration-200 ${
              replyFocused ? "border-black" : "border-gray-300"
            }`}
          />
          {replyError && <p className="text-red-600 mt-1 text-sm">{replyError}</p>}
          <button
            onClick={() => handleReplySubmit(comment.id)}
            disabled={replyLoading}
            className={`mt-2 px-4 py-2 rounded-md border border-black font-semibold transition ${
              replyLoading
                ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                : "bg-white text-black hover:bg-gray-100 active:bg-gray-200"
            }`}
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

  if (loading) return <p className="mt-4 text-gray-600">Loading comments...</p>;

  return (
    <div className="mt-5">
      <h3 className="text-lg font-semibold mb-3 text-black">
        Comments ({comments.length})
      </h3>
      {comments.length === 0 ? (
        <p className="text-gray-700">No comments yet...</p>
      ) : (
        comments.map((comment) => <CommentItem key={comment.id} comment={comment} />)
      )}
    </div>
  );
}
