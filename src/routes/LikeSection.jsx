import React, { useEffect, useState } from "react";

export default function LikeSection({ postId }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadLikes = async () => {
    try {
      const likeRes = await fetch("http://localhost:8999/post/get-likes", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postId: postId.id })
      });

      const likeData = await likeRes.json();
      if (likeData.success) setLikes(likeData.likeCount);

      const checkRes = await fetch("http://localhost:8999/post/check-like", {
        method: "POST",
        credentials: "include",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ postId: postId.id })
      });

      const checkData = await checkRes.json();
      if (checkData.success) setLiked(checkData.hasLiked);
    } catch (err) {
      console.error("Ошибка загрузки лайков:", err);
    } finally {
      setLoading(false);
    }
  };

  loadLikes();
}, [postId]);

const toggleLike = async () => {
  try {

    const url = liked ? "http://localhost:8999/post/unlike" : "http://localhost:8999/post/like";
    const method = liked ? "POST" : "POST";

    const res = await fetch(url, {
      method,
      credentials: "include",
      headers: { 
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ postId: postId.id })
    });

    const data = await res.json();
    if (data.success) {
      setLiked(!liked);
      setLikes(prev => liked ? prev - 1 : prev + 1);
    } else {
      console.warn("Не удалось изменить лайк:", data.message);
    }
  } catch (err) {
    console.error("Ошибка при изменении лайка:", err);
  }
};

  if (loading) {
    return <p style={{ fontSize: "12px" }}>Loading likes...</p>;
  }

  return (
    <div className="like-box">
      <button
        className={`like-btn ${liked ? "liked" : ""}`}
        onClick={toggleLike}
      >
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>

      <span className="like-count">{likes} likes</span>

      <style>{`
        .like-box {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 15px;
        }

        .like-btn {
          padding: 6px 12px;
          border: 1px solid #000;
          background: white;
          cursor: pointer;
          font-size: 14px;
        }

        .like-btn:hover {
          background: #eee;
        }

        .liked {
          background: #ffcccc;
          border-color: #d10000;
        }

        .like-count {
          font-size: 14px;
          color: #333;
        }
      `}</style>
    </div>
  );
}
