
import { useState, useEffect, useRef } from "react";
import PostCard from "./PostCard";
import {
  profileAvatar,
  profileCover,
  galleryPhotos,
} from "../data/posts";

function Profile({
  posts = [],
  onLike,
  onAddPost,
  onDeletePost,
  onComment,
  onDeleteComment,
}) {
  const [editing, setEditing] = useState(false);
  const [tab, setTab] = useState("posts");
  const [preview, setPreview] = useState("");

  const [name, setName] = useState(
    () => localStorage.getItem("profileName") ??
      "Trương Hữu Của"
  );

  const [job, setJob] = useState(
    () => localStorage.getItem("profileJob") ??
      "Sinh viên Công nghệ thông tin"
  );

  const [location, setLocation] = useState(
    () => localStorage.getItem("profileLocation") ??
      "TP. Hồ Chí Minh"
  );

  const [bio, setBio] = useState(
    () => localStorage.getItem("profileBio") ??
      "Lưu giữ những khoảnh khắc đáng nhớ."
  );

  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [loadingImage, setLoadingImage] = useState(false);

  const fileInput = useRef(null);

  const avatar = profileAvatar;
  const cover = profileCover;

  // Lưu thông tin cá nhân
  useEffect(() => {
    localStorage.setItem("profileName", name);
    localStorage.setItem("profileJob", job);
    localStorage.setItem("profileLocation", location);
    localStorage.setItem("profileBio", bio);
  }, [name, job, location, bio]);

  // Đóng ảnh khi nhấn Escape
  useEffect(() => {
    if (!preview) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setPreview("");
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [preview]);

  // Lọc bài viết cá nhân
  const myPosts = posts.filter(
    (post) => post.author === "Trương Hữu Của"
  );

  // Xử lý chọn ảnh
  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Vui lòng chọn file hình ảnh!");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Vui lòng chọn ảnh nhỏ hơn 1MB!");
      e.target.value = "";
      return;
    }

    setLoadingImage(true);

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
      setLoadingImage(false);
    };

    reader.onerror = () => {
      alert("Không thể đọc hình ảnh!");
      setLoadingImage(false);
    };

    reader.readAsDataURL(file);
  }

  // Xóa ảnh đang chọn
  function removeImage() {
    setImage("");

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  // Đăng bài viết
  function handleSubmit() {
    if (!content.trim() && !image) return;

    onAddPost(content.trim(), image);

    setContent("");
    removeImage();
  }

  return (
    <div className="profile">

      {/* PHẦN ĐẦU TRANG CÁ NHÂN */}
      <section className="profile-info">

        {/* Ảnh bìa */}
        <div className="profile-cover">
          <img
            className="cover-main"
            src={cover}
            alt="Ảnh bìa"
          />

          <img
            className="cover-side"
            src={galleryPhotos[4]}
            alt="Ảnh kỷ niệm"
          />

          <img
            className="cover-last"
            src={galleryPhotos[5]}
            alt="Ảnh kỷ niệm"
          />
        </div>

        {/* Avatar và thông tin */}
        <div className="profile-identity">
          <img
            className="profile-avatar"
            src={avatar}
            alt="Ảnh đại diện"
          />

          <div className="profile-name">
            <h2>{name}</h2>
            <p>{job}</p>

            <div className="profile-stats">
              <span>
                <strong>{myPosts.length}</strong> bài viết
              </span>

              <span>
                <strong>250</strong> người theo dõi
              </span>

              <span>
                <strong>180</strong> đang theo dõi
              </span>
            </div>
          </div>

          <button
            className="edit-profile-btn"
            onClick={() => setEditing(!editing)}
          >
            {editing
              ? "Đóng chỉnh sửa"
              : "✏️ Chỉnh sửa trang cá nhân"}
          </button>
        </div>

        {/* Form chỉnh sửa thông tin */}
        {editing && (
          <div className="edit-profile-form">
            <h3>Chỉnh sửa thông tin cá nhân</h3>

            <label>Họ và tên</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Nghề nghiệp</label>
            <input
              value={job}
              onChange={(e) => setJob(e.target.value)}
            />

            <label>Địa chỉ</label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <label>Tiểu sử</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />

            <button onClick={() => setEditing(false)}>
              Lưu thay đổi
            </button>
          </div>
        )}

        {/* Menu trang cá nhân */}
        <nav className="profile-tabs">

          <button
            className={tab === "posts" ? "active" : ""}
            onClick={() => setTab("posts")}
          >
            Bài viết
          </button>

          <button
            className={tab === "about" ? "active" : ""}
            onClick={() => setTab("about")}
          >
            Giới thiệu
          </button>

          <button
            className={tab === "photos" ? "active" : ""}
            onClick={() => setTab("photos")}
          >
            Ảnh
          </button>

        </nav>
      </section>

      {/* BỐ CỤC HAI CỘT */}
      <div className="profile-layout">

        {/* CỘT BÊN TRÁI */}
        <aside className="profile-sidebar">

          {/* Giới thiệu */}
          <section className="panel intro-panel">
            <h3>Giới thiệu</h3>

            <p className="bio">{bio}</p>

            <div className="intro-line">
              <span>🎓</span>
              {job}
            </div>

            <div className="intro-line">
              <span>📍</span>
              {location}
            </div>

            <button
              className="secondary-button"
              onClick={() => setEditing(true)}
            >
              Chỉnh sửa thông tin
            </button>
          </section>

          {/* Thư viện ảnh */}
          <section className="panel gallery-panel">
            <div className="panel-heading">
              <h3>Ảnh</h3>

              <button
                className="text-button"
                onClick={() => setTab("photos")}
              >
                Xem tất cả ảnh
              </button>
            </div>

            <div className="gallery-grid">
              {galleryPhotos.map((src, index) => (
                <button
                  key={src}
                  onClick={() => setPreview(src)}
                >
                  <img
                    src={src}
                    alt={`Ảnh kỷ niệm ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </section>
        </aside>

        {/* CỘT BÊN PHẢI */}
        <div className="profile-main">

          {/* Tab giới thiệu */}
          {tab === "about" && (
            <section className="panel about-panel">
              <h3>Thông tin cá nhân</h3>

              <p>
                <strong>Họ và tên:</strong> {name}
              </p>

              <p>
                <strong>Nghề nghiệp:</strong> {job}
              </p>

              <p>
                <strong>Địa chỉ:</strong> {location}
              </p>

              <p>
                <strong>Tiểu sử:</strong> {bio}
              </p>
            </section>
          )}

          {/* Tab ảnh */}
          {tab === "photos" && (
            <section className="panel">
              <h3>Thư viện ảnh</h3>

              <div className="gallery-grid full-gallery">
                {[
                  ...new Set([
                    ...myPosts
                      .map((post) => post.image)
                      .filter(Boolean),
                    ...galleryPhotos,
                  ]),
                ].map((src, index) => (
                  <button
                    key={src}
                    onClick={() => setPreview(src)}
                  >
                    <img
                      src={src}
                      alt={`Ảnh ${index + 1}`}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Tab bài viết */}
          {tab === "posts" && (
            <>
              {/* Khung đăng bài */}
              <div className="create-post">

                <div className="create-post-header">
                  <img
                    className="post-avatar"
                    src={avatar}
                    alt="Avatar"
                  />

                  <textarea
                    placeholder={`${name}, bạn đang nghĩ gì?`}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>

                {/* Xem trước ảnh */}
                {image && (
                  <div className="image-preview">
                    <img
                      src={image}
                      alt="Ảnh xem trước"
                    />

                    <button
                      className="remove-image"
                      onClick={removeImage}
                    >
                      ✕
                    </button>
                  </div>
                )}

                <div className="create-post-actions">
                  <label className="upload-image">
                    📷 Ảnh

                    <input
                      ref={fileInput}
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      disabled={loadingImage}
                      hidden
                    />
                  </label>

                  <button
                    className="publish-btn"
                    onClick={handleSubmit}
                    disabled={
                      loadingImage ||
                      (!content.trim() && !image)
                    }
                  >
                    {loadingImage
                      ? "Đang đọc ảnh..."
                      : "Đăng bài viết"}
                  </button>
                </div>
              </div>

              {/* Danh sách bài viết */}
              <div className="profile-posts">
                <h3>Bài viết của tôi</h3>

                {myPosts.length === 0 && (
                  <p>Chưa có bài viết nào.</p>
                )}

                {myPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    profileName={name}
                    onLike={onLike}
                    onComment={onComment}
                    onDeleteComment={onDeleteComment}
                    onDeletePost={onDeletePost}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Phóng to hình ảnh */}
      {preview && (
        <div
          className="photo-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreview("")}
        >
          <button
            className="photo-close"
            aria-label="Đóng ảnh"
            onClick={() => setPreview("")}
          >
            ✕
          </button>

          <img
            src={preview}
            alt="Ảnh đang xem"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default Profile;
