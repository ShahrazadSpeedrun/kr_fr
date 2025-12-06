import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import LikeSection from "./LikeSection";
import CommentBox from "./CommentBox";
import CommentSection from "./CommentSection"

export default function Post() {
  const location = useLocation();
  const navigate = useNavigate();

  const post = location.state;

  if (!post) {
    return (
      <>
        <Navbar />
        <div id="post" style={{ textAlign: "center", paddingTop: "20px" }}>
          <p>No post data.</p>
          <button onClick={() => navigate("/")}>Go back</button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="back-bar">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>

      <div id="post" className="post-wrapper">
        <div className="post-box">
          <h1>{post.title}</h1>

          <p className="full-text">{post.description}</p>

          <p className="date">
            Posted: {new Date(post.created_at).toLocaleString()}
          </p>
        <LikeSection postId={post} />       
        <CommentBox postId={post.id} onCommentCreated={(c) => console.log("new comment", c)} /> 
        <CommentSection postId={post.id} />
        </div>
      </div>

      <style>{`
        body {
          margin: 0;
          padding: 0;
        }
          
        .back-bar {
          width: 100%;
          display: flex;
          justify-content: flex-start;
          padding-left: 20px;
          margin-top: 5px; 
        }

        .back-btn {
          border: 1px solid #000;
          background: white;
          padding: 5px 12px;
          cursor: pointer;
          font-size: 14px;
        }

        .back-btn:hover {
          background: #eee;
        }

        .post-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
          padding-top: 0;
        }

        .post-box {
          width: 700px;
          padding: 20px;
          border: 1px solid #000;
        }

        .post-box h1 {
          font-size: 22px;
          margin-bottom: 10px;
        }

        .full-text {
          font-size: 15px;
          line-height: 1.4;
          margin-bottom: 20px;
          white-space: pre-wrap;
        }

        .date {
          font-size: 11px;
          color: #555;
        }
      `}</style>
    </>
  );
}
