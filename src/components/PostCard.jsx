
import { useState } from "react";
import { profileAvatar } from "../data/posts";

function PostCard({
  post,
  profileName,
  onLike,
  onComment,
  onDeleteComment,
  onDeletePost,
}) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [preview, setPreview] = useState("");

  const comments = post.comments || [];
  const isMine = post.author === "Trương Hữu Của";
  const avatar = profileAvatar;

  // Hỗ trợ cả một ảnh và nhiều ảnh
  const images =
    Array.isArray(post.images) && post.images.length > 0
      ? post.images
      : post.image
        ? [post.image]
        : [];

  const authorName = isMine
    ? profileName ??
      localStorage.getItem("profileName") ??
      post.author
    : post.author;

  // Gửi bình luận
  function handleComment(e) {
    e.preventDefault();

    if (!comment.trim()) return;

    onComment(post.id, comment.trim());
    setComment("");
  }

  // Chia sẻ bài viết
  async function handleShare() {
    try {
      await navigator.clipboard.writeText(
        `${authorName}\n${post.content}`
      );

      alert("Đã sao chép nội dung bài viết!");
    } catch {
      alert("Không thể chia sẻ bài viết!");
    }
  }

  return (
    <article className="post-card social-post">

      {/* Thông tin người đăng */}
      <div className="social-post-header">

        {isMine ? (
          <img
            className="post-avatar"
            src={avatar}
            alt="Ảnh đại diện"
          />
        ) : (
          <div className="default-avatar">
            {post.author?.charAt(0)}
          </div>
        )}

        <div className="post-user">
          <strong>{authorName}</strong>
          <small>
            {post.time || "Bài viết"} · 🌐
          </small>
        </div>

        {isMine && onDeletePost && (
          <button
            className="delete-post"
            title="Xóa bài viết"
            onClick={() => onDeletePost(post.id)}
          >
            🗑️
          </button>
        )}
      </div>
{/* Nội dung bài viết */}
<p className="social-post-content">
  {post.content}
</p>

{/* Hiển thị vị trí bài đăng */}
{post.location &&
  Number.isFinite(post.location.lat) &&
  Number.isFinite(post.location.lng) && (
    <p className="post-location">
      📍{" "}
      {post.location.name ||
        `${post.location.lat.toFixed(5)}, ${post.location.lng.toFixed(5)}`}
    </p>
  )}
      {/* Hiển thị một ảnh */}
      {images.length === 1 && (
        <img
          className="social-post-image"
          src={images[0]}
          alt="Ảnh bài viết"
          loading="lazy"
          onClick={() => setPreview(images[0])}
        />
      )}

      {/* Hiển thị nhiều ảnh */}
      {images.length > 1 && (
        <div className="post-image-grid">
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Ảnh bài viết ${index + 1}`}
              loading="lazy"
              onClick={() => setPreview(src)}
            />
          ))}
        </div>
      )}

      {/* Thống kê tương tác */}
      <div className="social-post-stats">
        <span>
          <b className="reaction">♥</b>{" "}
          {Number(post.likes || 0).toLocaleString("vi-VN")}
          {" "}lượt thích
        </span>

        <button
          type="button"
          className="comment-count"
          onClick={() => setShowComments(!showComments)}
          aria-expanded={showComments}
        >
          {comments.length} bình luận
        </button>
      </div>

      {/* Các nút tương tác */}
      <div className="social-post-actions">

        <button
          className={post.liked ? "liked" : ""}
          onClick={() => onLike(post.id)}
          aria-pressed={Boolean(post.liked)}
        >
          {post.liked ? "❤️ Đã thích" : "👍 Thích"}
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
        >
          💬 Bình luận
        </button>

        <button onClick={handleShare}>
          ↗ Chia sẻ
        </button>

      </div>

      {/* Khu vực bình luận */}
      {showComments && (
        <div className="comments-section">

          {comments.length === 0 && (
            <p className="empty-comment">
              Chưa có bình luận nào.
            </p>
          )}

          {comments.map((item) => (
            <div
              className="comment-item"
              key={item.id}
            >
              <img
                className="comment-avatar"
                src={avatar}
                alt="Ảnh đại diện"
              />

              <div className="comment-body">
                <strong>{item.author}</strong>
                <p>{item.content}</p>
                <small>{item.time}</small>
              </div>

              <button
                className="delete-comment"
                title="Xóa bình luận"
                onClick={() =>
                  onDeleteComment(post.id, item.id)
                }
              >
                ✕
              </button>
            </div>
          ))}

          <form
            className="comment-form"
            onSubmit={handleComment}
          >
            <img
              className="comment-avatar"
              src={avatar}
              alt="Ảnh đại diện"
            />

            <input
              type="text"
              placeholder="Viết bình luận..."
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
            />

            <button
              type="submit"
              disabled={!comment.trim()}
            >
              Gửi
            </button>
          </form>
        </div>
      )}

      {/* Phóng to ảnh */}
      {preview && (
        <div
          className="photo-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh bài viết"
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
    </article>
  );
}

export default PostCard;
