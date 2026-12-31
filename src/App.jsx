import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";

import { initialPosts } from "./data/posts";

function AppContent() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const page =
    {
      "/": "feed",
      "/create": "create",
      "/map": "map",
      "/profile": "profile",
      "/about": "about",
    }[pathname] || "feed";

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
  const [search, setSearch] = useState("");
  const [postLocation, setPostLocation] = useState(null);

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

  // Tìm kiếm
  function handleSearch(value) {
    setSearch(value);
    setShowFeed(true);

    if (pathname !== "/") {
      navigate("/");
    }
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
  function handleAddPost(
    content,
    image,
    location = null,
    topic = "Khác"
  ) {
    const newPost = {
      id: Date.now(),
      author: "Trương Hữu Của",
      content,
      image,
      location,
      topic,
      likes: 0,
      liked: false,
      comments: [],
      time: new Date().toLocaleString("vi-VN"),
    };

    setPosts((prev) => [newPost, ...prev]);

    setPostLocation(null);
    setSearch("");
    setShowFeed(true);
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

  // Cập nhật tiêu đề website
  useEffect(() => {
    const titles = {
      feed: "Bảng tin",
      create: "Đăng bài",
      map: "Bản đồ",
      profile: "Trang cá nhân",
      about: "Giới thiệu",
    };

    document.title =
      titles[page] + " - Letters Social";
  }, [page]);

  // Chọn vị trí rồi chuyển trang đăng bài
  function chooseLocation(position) {
    setPostLocation(position);
    navigate("/create");
  }

  const actions = {
    onLike: handleLike,
    onComment: handleComment,
    onDeleteComment: handleDeleteComment,
    onDeletePost: handleDeletePost,
  };

  return (
    <>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        search={search}
        setSearch={handleSearch}
      />

      <main
        className={`page page-${page} ${
          page === "feed" ? "feed-page" : ""
        }`}
      >
        <Routes>
          {/* Trang bảng tin */}
          <Route
            path="/"
            element={
              <HomePage
                posts={filteredPosts}
                search={search}
                clearSearch={() => handleSearch("")}
                showFeed={showFeed}
                setShowFeed={setShowFeed}
                postLocation={postLocation}
                onSelectLocation={chooseLocation}
                {...actions}
              />
            }
          />

          {/* Trang đăng bài */}
          <Route
            path="/create"
            element={
              <CreatePostPage
                onAddPost={handleAddPost}
                postLocation={postLocation}
                setPostLocation={setPostLocation}
              />
            }
          />

          {/* Trang bản đồ */}
          <Route
            path="/map"
            element={
              <MapPage
                postLocation={postLocation}
                onSelectLocation={chooseLocation}
              />
            }
          />

          {/* Trang cá nhân */}
          <Route
            path="/profile"
            element={
              <ProfilePage
                posts={posts}
                onAddPost={handleAddPost}
                {...actions}
              />
            }
          />

          {/* Trang giới thiệu */}
          <Route
            path="/about"
            element={<AboutPage />}
          />

          {/* Đường dẫn không hợp lệ */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  );
}