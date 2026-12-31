import { useState } from "react";
import NewsFeed from "../components/NewsFeed";
import MapPicker from "../components/MapPicker";
import { initialPosts } from "../data/posts";

export default function HomePage({
  posts,
  search,
  clearSearch,
  showFeed,
  setShowFeed,
  postLocation,
  onSelectLocation,
  ...actions
}) {
  const [topic, setTopic] = useState("Tất cả");

  const filteredPosts = posts.filter((post) => {
    const category =
      post.topic ||
      initialPosts.find((item) => item.id === post.id)?.topic ||
      "Khác";

    return topic === "Tất cả" || category === topic;
  });

  return (
    <>
      <div className="feed-toolbar route-toolbar">
        <h2>
          {search.trim()
            ? `Kết quả tìm kiếm (${filteredPosts.length})`
            : "Bảng tin của bạn"}
        </h2>

        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option>Tất cả</option>
          <option>Kỷ niệm</option>
          <option>Đời sống</option>
          <option>Học tập</option>
          <option>Khác</option>
        </select>

        <button
          className="secondary-button"
          onClick={() => setShowFeed((prev) => !prev)}
        >
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>
      </div>

      {search.trim() && (
        <div className="search-result">
          <span>Tìm kiếm: "{search}"</span>

          <button onClick={clearSearch}>
            ✕ Xóa tìm kiếm
          </button>
        </div>
      )}

      {showFeed && (
        <div className="feed-map-layout">
          <NewsFeed posts={filteredPosts} {...actions} />

          <aside className="map-sidebar">
            <MapPicker
              value={postLocation}
              onSelect={onSelectLocation}
            />
          </aside>
        </div>
      )}
    </>
  );
}