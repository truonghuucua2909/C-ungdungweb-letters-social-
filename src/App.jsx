
import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import Profile from "./components/Profile";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem("socialPosts");
      const data = saved ? JSON.parse(saved) : initialPosts;

      return data.map((post) => ({
        ...post,
        liked: post.liked || false,
        comments: post.comments || [],
      }));
    } catch {
      return initialPosts;
    }
  });

  const [showFeed, setShowFeed] = useState(true);
  const [page, setPage] = useState("profile");
  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") === "true"
  );

  // Lưu bài viết
  useEffect(() => {
    try {
      localStorage.setItem(
        "socialPosts",
        JSON.stringify(posts)
      );
    } catch (error) {
      console.error("Không thể lưu dữ liệu:", error);
    }
  }, [posts]);

  // Chế độ sáng tối
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);

    localStorage.setItem(
      "darkMode",
      String(darkMode)
    );
  }, [darkMode]);

  // Xử lý tìm kiếm - đã sửa lỗi ESLint
  function handleSearch(value) {
    setSearch(value);
    setShowFeed(true);
    setPage("feed");
  }

  // Lọc bài viết
  const filteredPosts = posts.filter((post) => {
    const keyword = search.trim().toLowerCase();

    const author =
      post.author === "Trương Hữu Của"
        ? localStorage.getItem("profileName") ??
          post.author
        : post.author;

    return (
      (post.content || "")
        .toLowerCase()
        .includes(keyword) ||
      (author || "")
        .toLowerCase()
        .includes(keyword)
    );
  });

  // Thích và bỏ thích
  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: Math.max(
                0,
                post.likes + (post.liked ? -1 : 1)
              ),
            }
          : post
      )
    );
  }

  // Đăng bài viết
  function handleAddPost(content, image) {
    const newPost = {
      id: Date.now(),
      author: "Trương Hữu Của",
      content,
      image,
      likes: 0,
      liked: false,
      comments: [],
      time: new Date().toLocaleString("vi-VN"),
    };

    setPosts((prev) => [newPost, ...prev]);
  }

  // Xóa bài viết
  function handleDeletePost(id) {
    if (window.confirm("Bạn muốn xóa bài viết này?")) {
      setPosts((prev) =>
        prev.filter((post) => post.id !== id)
      );
    }
  }

  // Thêm bình luận
  function handleComment(postId, content) {
    if (!content.trim()) return;

    const newComment = {
      id: Date.now(),
      author:
        localStorage.getItem("profileName") ??
        "Trương Hữu Của",
      content: content.trim(),
      time: new Date().toLocaleString("vi-VN"),
    };

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...(post.comments || []),
                newComment,
              ],
            }
          : post
      )
    );
  }

  // Xóa bình luận
  function handleDeleteComment(postId, commentId) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: (post.comments || []).filter(
                (comment) => comment.id !== commentId
              ),
            }
          : post
      )
    );
  }

  // Tiêu đề website
  useEffect(() => {
    document.title =
      page === "feed"
        ? `Letters Social - ${posts.length} bài viết`
        : "Trang cá nhân - Letters Social";
  }, [posts.length, page]);

  return (
    <>
      <Header
        page={page}
        setPage={setPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        search={search}
        setSearch={handleSearch}
      />

      <main className="page">

        {/* Bảng tin */}
        {page === "feed" && (
          <>
            <div className="feed-toolbar">
              <h2>
                {search.trim()
                  ? `Kết quả tìm kiếm (${filteredPosts.length})`
                  : "Bảng tin của bạn"}
              </h2>

              <button
                onClick={() =>
                  setShowFeed((prev) => !prev)
                }
              >
                {showFeed
                  ? "Ẩn bảng tin"
                  : "Hiện bảng tin"}
              </button>
            </div>

            {search.trim() && (
              <div className="search-result">
                <span>Tìm kiếm: "{search}"</span>

                <button onClick={() => handleSearch("")}>
                  ✕ Xóa tìm kiếm
                </button>
              </div>
            )}

            {showFeed && (
              <NewsFeed
                posts={filteredPosts}
                onLike={handleLike}
                onComment={handleComment}
                onDeleteComment={handleDeleteComment}
                onDeletePost={handleDeletePost}
              />
            )}
          </>
        )}

        {/* Trang cá nhân */}
        {page === "profile" && (
          <Profile
            posts={posts}
            onLike={handleLike}
            onAddPost={handleAddPost}
            onDeletePost={handleDeletePost}
            onComment={handleComment}
            onDeleteComment={handleDeleteComment}
          />
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
  