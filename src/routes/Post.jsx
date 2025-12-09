import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import LikeSection from "./LikeSection";
import CommentBox from "./CommentBox";
import CommentSection from "./CommentSection";

export default function Post() {
  const location = useLocation();
  const navigate = useNavigate();

  const post = location.state;

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="text-center pt-6">
          <p className="text-gray-700">No post data.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 px-4 py-2 border border-black rounded bg-white hover:bg-gray-100 transition"
          >
            Go back
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* Back button */}
      <div className="w-full flex justify-start px-6 mt-3">
        <button
          className="px-4 py-1.5 text-sm border border-black rounded bg-white hover:bg-gray-100 transition"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>

      {/* Post container */}
      <div className="w-full flex justify-center mt-4">
        <div className="w-full max-w-2xl p-6 border border-black bg-white rounded">
          
          <h1 className="text-2xl font-bold mb-3">{post.title}</h1>

          <p className="text-[15px] leading-relaxed whitespace-pre-wrap mb-6 text-gray-900">
            {post.description}
          </p>

          <p className="text-xs text-gray-600 mb-4">
            Posted: {new Date(post.created_at).toLocaleString()}
          </p>

          {/* Like section */}
          <LikeSection postId={post} />

          {/* Comments */}
          <CommentBox
            postId={post.id}
            onCommentCreated={(c) => console.log("new comment", c)}
          />

          <CommentSection postId={post.id} />

        </div>
      </div>
    </>
  );
}
