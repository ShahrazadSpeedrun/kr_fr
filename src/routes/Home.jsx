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

        if (!res.ok) {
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

      <div id="home" className="page-wrapper">
        <div className="page-box">
          <h1>Posts</h1>

          {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}

          {posts.length === 0 ? (
            <p className="notice">No posts found.</p>
          ) : (
            <div className="post-list">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="post-item"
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
                  style={{ cursor: "pointer" }}
                >
                  <h2>{post.title}</h2>

                  <p className="short-text">
                    {post.description.length > 120
                      ? post.description.slice(0, 120) + "..."
                      : post.description}
                  </p>

                  <p className="date">
                    {new Date(post.created_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={page === num ? "active-page" : ""}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        body, html {
          margin: 0;
          height: 100%;
          font-family: sans-serif;
        }

        .page-wrapper {
          width: 100%;
          min-height: calc(100vh - 50px);
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding-top: 20px;
        }

        .page-box {
          padding: 20px;
          border: 1px solid #000;
          width: 700px;
          box-sizing: border-box;
        }

        .post-list {
          margin-top: 10px;
          width: 100%;
        }

        .post-item {
          border: 1px solid #000;
          padding: 15px;
          margin-bottom: 15px;
          width: 100%;
          box-sizing: border-box;
        }

        .post-item h2 {
          font-size: 18px;
          margin: 0 0 8px 0;
        }

        .short-text {
          margin: 5px 0;
          font-size: 14px;
          line-height: 1.3;
          overflow: hidden;
        }

        .date {
          font-size: 11px;
          color: #555;
        }

        .pagination {
          margin-top: 15px;
          display: flex;
          gap: 5px;
          flex-wrap: wrap;
        }

        .pagination button {
          border: 1px solid #000;
          padding: 5px 10px;
          cursor: pointer;
          background: white;
          font-size: 13px;
        }

        .active-page {
          background: black !important;
          color: white !important;
        }
      `}</style>
    </>
  );
}
