import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await fetch(
          `http://localhost:8999/post/get-posts?page=${page}&pageSize=${pageSize}`
        );

        if (!res.ok) {``
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || "Failed to load posts");
        }

        const data = await res.json();
        setPosts(data.posts || []);
        setTotalPosts(data.totalPosts || 0);
      } catch (err) {
        setError(err.message);
      }
    };

    loadPosts();
  }, [page]);

  const totalPages = Math.ceil(totalPosts / pageSize);

  return (
    <>
      <Navbar />

      <div className="w-full min-h-[calc(100vh-50px)] flex justify-center pt-6 px-4">
        <div className="w-full max-w-2xl border border-black p-6 bg-white rounded">
          <h1 className="text-2xl font-bold mb-4">Posts</h1>

          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

          {posts.length === 0 ? (
            <p className="text-gray-700">No posts found.</p>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="border border-black p-4 cursor-pointer rounded hover:bg-gray-50 transition"
                  onClick={() =>
                    navigate(`/post/${post.id}`, {
                      state: {
                        id: post.id,
                        title: post.title,
                        description: post.description,
                        created_at: post.created_at,
                      },
                    })
                  }
                >
                  <h2 className="text-lg font-semibold mb-2">{post.title}</h2>

                  <p className="text-sm text-gray-800 mb-2">
                    {post.description.length > 120
                      ? post.description.slice(0, 120) + "..."
                      : post.description}
                  </p>

                  <p className="text-xs text-gray-500">
                    {new Date(post.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap gap-2 mt-6">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`px-3 py-1 border border-black rounded transition ${
                  page === num
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
