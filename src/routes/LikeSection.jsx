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
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ postId: postId.id }),
        });

        const likeData = await likeRes.json();
        if (likeData.success) setLikes(likeData.likeCount);

        const checkRes = await fetch("http://localhost:8999/post/check-like", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ postId: postId.id }),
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
      const url = liked
        ? "http://localhost:8999/post/unlike"
        : "http://localhost:8999/post/like";

      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId: postId.id }),
      });

      const data = await res.json();
      if (data.success) {
        setLiked(!liked);
        setLikes((prev) => (liked ? prev - 1 : prev + 1));
      } else {
        console.warn("Не удалось изменить лайк:", data.message);
      }
    } catch (err) {
      console.error("Ошибка при изменении лайка:", err);
    }
  };

  if (loading) {
    return <p className="text-sm text-gray-600 mt-2">Loading likes...</p>;
  }

  return (
    <div className="flex items-center gap-3 mt-4">
      <button
        onClick={toggleLike}
        className={`px-3 py-1 border border-black rounded-md font-semibold transition ${
          liked
            ? "bg-red-100 text-red-700 border-red-600"
            : "bg-white text-black hover:bg-gray-100 active:bg-gray-200"
        }`}
      >
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>
      <span className="text-sm text-gray-700">{likes} likes</span>
    </div>
  );
}
