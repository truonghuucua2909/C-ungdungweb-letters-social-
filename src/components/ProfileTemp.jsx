
import { useState, useEffect, useRef } from "react";
import PostCard from "./PostCard";

function Profile({
  posts = [],
  onLike,
  onAddPost,
  onDeletePost,
  onComment,
  onDeleteComment,
}) {
  const [editing, setEditing] = useState(false);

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
      "Yêu thích lập trình, nghe nhạc và du lịch."
  );

  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [loadingImage, setLoadingImage] = useState(false);

  const fileInput = useRef(null);

  const avatar = `${import.meta.env.BASE_URL}Mandan.jpg`;
  const cover = `${import.meta.env.BASE_URL}manu.jpg`;

  useEffect(() => {
    localStorage.setItem("profileName", name);
    localStorage.setItem("profileJob", job);
    localStorage.setItem("profileLocation", location);
    localStorage.setItem("profileBio", bio);
  }, [name, job, location, bio]);

  const myPosts = posts.filter(
    (post) => post.author === "Trương Hữu Của"
  );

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

  function removeImage() {
    setImage("");

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  function handleSubmit() {
    if (!content.trim() && !image) return;

    onAddPost(content.trim(), image);

    setContent("");
    removeImage();
  }

  return (
    <div className="profile">

      {/* Thông tin cá nhân */}
      <div className="profile-info">

        <div className="profile-cover">
          <img src={cover} alt="Ảnh bìa" />
        </div>

        <img
          className="profile-avatar"
          src={avatar}
          alt="Ảnh đại diện"
        />

        <h2>{name}</h2>
        <p>{job}</p>
        <p>📍 {location}</p>
        <p>{bio}</p>

        {/* Thống kê */}
        <div className="profile-stats">
          <div>
            <strong>{myPosts.length}</strong>
            <span>Bài viết</span>
          </div>

          <div>
            <strong>250</strong>
            <span>Người theo dõi</span>
          </div>

          <div>
            <strong>180</strong>
            <span>Đang theo dõi</span>
          </div>
        </div>

        {/* Chỉnh sửa thông tin */}
        <button
          className="edit-profile-btn"
          onClick={() => setEditing(!editing)}
        >
          {editing
            ? "Đóng chỉnh sửa"
            : "✏️ Chỉnh sửa trang cá nhân"}
        </button>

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
      </div>

      {/* Đăng bài viết */}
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

        {image && (
          <div className="image-preview">
            <img src={image} alt="Ảnh xem trước" />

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
            onLike={onLike}
            onComment={onComment}
            onDeleteComment={onDeleteComment}
            onDeletePost={onDeletePost}
          />
        ))}
      </div>
    </div>
  );
}

export default Profile;
