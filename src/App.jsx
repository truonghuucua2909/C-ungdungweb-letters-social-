
import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import Profile from "./components/Profile";
import { initialPosts } from "./data/posts";

function App() {
  // Khởi tạo dữ liệu bài viết
  const [posts, setPosts] = useState(() => {
    try {
      const saved = localStorage.getItem("socialPosts-v2");

      let data = saved ? JSON.parse(saved) : null;

      if (!Array.isArray(data)) {
        const oldPosts = JSON.parse(
          localStorage.getItem("socialPosts") || "[]"
        );

        const customPosts = Array.isArray(oldPosts)
          ? oldPosts.filter(
              (post) => Number(post.id) > 1000000
            )
          : [];

        data = [...customPosts, ...initialPosts];
      }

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
        "socialPosts-v2",
        JSON.stringify(posts)
      );
    } catch (error) {
      console.error("Không thể lưu dữ liệu:", error);
    }
  }, [posts]);

  // Chế độ sáng tối
  useEffect(() => {
    document.body.classList.toggle(
      "dark-mode",
      darkMode
    );

    localStorage.setItem(
      "darkMode",
      String(darkMode)
    );
  }, [darkMode]);

  // Tìm kiếm bài viết
  function handleSearch(value) {
    setSearch(value);
    setShowFeed(true);
    setPage("feed");
  }

  // Lọc kết quả tìm kiếm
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

  // Thích và bỏ thích bài viết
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

  // Đăng bài viết mới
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
                (comment) =>
                  comment.id !== commentId
              ),
            }
          : post
      )
    );
  }

  // Cập nhật tiêu đề website
  useEffect(() => {
    document.title =
      page === "feed"
        ? "Bảng tin - Letters Social"
        : "Trang cá nhân - Letters Social";
  }, [page]);

  return (
    <>
      {/* Thanh điều hướng */}
      <Header
        page={page}
        setPage={setPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        search={search}
        setSearch={handleSearch}
      />

      <main className={`page page-${page}`}>

        {/* Trang bảng tin */}
        {page === "feed" && (
          <>
            <div className="feed-toolbar">
              <h2>
                {search.trim()
                  ? `Kết quả tìm kiếm (${filteredPosts.length})`
                  : "Bảng tin của bạn"}
              </h2>

              <button
                className="secondary-button"
                onClick={() =>
                  setShowFeed((prev) => !prev)
                }
              >
                {showFeed
                  ? "Ẩn bảng tin"
                  : "Hiện bảng tin"}
              </button>
            </div>

            {/* Kết quả tìm kiếm */}
            {search.trim() && (
              <div className="search-result">
                <span>
                  Tìm kiếm: "{search}"
                </span>

                <button
                  onClick={() => handleSearch("")}
                >
                  ✕ Xóa tìm kiếm
                </button>
              </div>
            )}

            {/* Danh sách bài viết */}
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
