import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { profileAvatar } from "../data/posts";
import MapPicker from "../components/MapPicker";

export default function CreatePostPage({
  onAddPost,
  postLocation,
  setPostLocation,
}) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [topic, setTopic] = useState("Đời sống");
  const [loadingImage, setLoadingImage] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const fileInput = useRef(null);
  const navigate = useNavigate();

  const name =
    localStorage.getItem("profileName") ??
    "Trương Hữu Của";

  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (
      !file.type.startsWith("image/") ||
      file.size > 1024 * 1024
    ) {
      alert("Vui lòng chọn ảnh nhỏ hơn hoặc bằng 1MB!");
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

  function handleSubmit(e) {
    e.preventDefault();

    if (loadingImage || (!content.trim() && !image)) return;

    onAddPost(
      content.trim(),
      image,
      postLocation,
      topic
    );

    navigate("/");
  }

  return (
    <section className="route-card">
      <h2>Đăng bài viết</h2>

      <form
        className="create-post route-form"
        onSubmit={handleSubmit}
      >
        <label>Chủ đề</label>

        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option>Đời sống</option>
          <option>Kỷ niệm</option>
          <option>Học tập</option>
          <option>Khác</option>
        </select>

        <div className="create-post-header">
          <img
            className="post-avatar"
            src={profileAvatar}
            alt="Ảnh đại diện"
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
              type="button"
              className="remove-image"
              onClick={removeImage}
              disabled={loadingImage}
            >
              ✕
            </button>
          </div>
        )}

        {postLocation && (
          <div className="route-location">
            <span>
              📍{" "}
              {postLocation.name ||
                `${postLocation.lat.toFixed(5)}, ${postLocation.lng.toFixed(5)}`}
            </span>

            <button
              type="button"
              className="secondary-button"
              onClick={() => setPostLocation(null)}
            >
              Xóa vị trí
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
            type="button"
            className="secondary-button"
            onClick={() => setShowMap(!showMap)}
          >
            {showMap ? "Đóng bản đồ" : "📍 Chọn vị trí"}
          </button>

          <button
            type="submit"
            className="publish-btn"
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
      </form>

      {showMap && (
        <MapPicker
          value={postLocation}
          onSelect={(position) => {
            setPostLocation(position);
            setShowMap(false);
          }}
        />
      )}
    </section>
  );
}