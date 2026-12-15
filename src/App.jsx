
import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import Profile from "./components/profile";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [page, setPage] = useState("feed");

  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  }

  useEffect(() => {
    document.title = page === "feed"
      ? `Letters Social - ${posts.length} bài viết`
      : "Trang cá nhân - Letters Social";
  }, [posts.length, page]);

  return (
    <>
      <Header />

      <main className="page">

        <div className="page-menu">
          <button onClick={() => setPage("feed")}>
            Bảng tin
          </button>

          <button onClick={() => setPage("profile")}>
            Trang cá nhân
          </button>
        </div>

        {page === "feed" && (
          <>
            <button onClick={() => setShowFeed(prev => !prev)}>
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>

            {showFeed && (
              <NewsFeed
                posts={posts}
                onLike={handleLike}
              />
            )}
          </>
        )}

        {page === "profile" && (
          <Profile posts={posts} />
        )}

      </main>

      <Footer />
    </>
  );
}

export default App;

