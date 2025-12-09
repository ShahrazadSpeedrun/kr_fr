import React, { useState } from "react";
import Navbar from "./Navbar";

export default function AdminPage() {
  const [postOpen, setPostOpen] = useState(false);
  const [banOpen, setBanOpen] = useState(false);

  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");
  const [postMessage, setPostMessage] = useState("");

  const [banUser, setBanUser] = useState("");
  const [banReason, setBanReason] = useState("");
  const [banMessage, setBanMessage] = useState("");

  const handlePostCreate = async () => {
    if (!postTitle.trim() || !postBody.trim()) {
      setPostMessage("❌ Заповніть усі поля");
      return;
    }

    try {
      const res = await fetch("http://localhost:8999/post/create-post", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: postTitle,
          description: postBody,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setPostMessage(`✅ ${data.message || "Пост успішно створено"}`);
        setPostTitle("");
        setPostBody("");
      } else {
        setPostMessage(`❌ ${data.message || "Помилка створення"}`);
      }
    } catch (err) {
      setPostMessage(`❌ Помилка: ${err.message}`);
    }
  };

  const handleBan = async () => {
    if (!banUser.trim()) return;

    try {
      const res = await fetch("http://localhost:8999/user/ban-user", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: banUser }),
      });

      const data = await res.json();

      if (data.success) {
        setBanMessage(`✅ ${data.message}`);
        setBanUser("");
        setBanReason("");
      } else {
        setBanMessage(`❌ ${data.message}`);
      }
    } catch (err) {
      setBanMessage(`❌ Помилка: ${err.message}`);
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 space-y-6 max-w-xl mx-auto bg-white min-h-screen text-black">
        <h1 className="text-2xl font-bold tracking-wide">
          Панель адміністратора
        </h1>

        <div className="space-y-2">
          <button
            onClick={() => setPostOpen(!postOpen)}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition font-semibold shadow"
          >
            {postOpen ? "Закрити створення поста" : "Створити пост"}
          </button>

          {postOpen && (
            <div className="border border-gray-300 rounded-xl p-4 shadow bg-gray-50 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">
                Створення поста
              </h3>

              <input
                type="text"
                placeholder="Заголовок"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-black focus:border-black outline-none"
              />

              <textarea
                placeholder="Текст поста"
                value={postBody}
                onChange={(e) => setPostBody(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-black min-h-[120px] focus:border-black outline-none"
              />

              <button
                onClick={handlePostCreate}
                className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition font-semibold"
              >
                Опублікувати
              </button>

              {postMessage && (
                <p className="mt-2 text-sm font-medium text-gray-800">
                  {postMessage}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <button
            onClick={() => setBanOpen(!banOpen)}
            className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition font-semibold shadow"
          >
            {banOpen ? "Закрити керування банами" : "Бани"}
          </button>

          {banOpen && (
            <div className="border border-gray-300 rounded-xl p-4 shadow bg-gray-50 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Видати бан</h3>

              <input
                type="text"
                placeholder="Ім’я користувача"
                value={banUser}
                onChange={(e) => setBanUser(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-black focus:border-black outline-none"
              />

              <input
                type="text"
                placeholder="Причина бану"
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-black focus:border-black outline-none"
              />

              <button
                disabled={!banUser.trim()}
                onClick={handleBan}
                className={`px-4 py-2 rounded-lg text-white transition font-semibold ${
                  banUser.trim()
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-300 cursor-not-allowed text-gray-600"
                }`}
              >
                Забанити
              </button>

              {banMessage && (
                <p className="mt-2 text-sm font-medium text-gray-800">
                  {banMessage}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
