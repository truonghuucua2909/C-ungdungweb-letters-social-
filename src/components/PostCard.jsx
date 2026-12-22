
import { useState } from "react";

function PostCard({
  post,
  onLike,
  onComment,
  onDeleteComment,
  onDeletePost,
}) {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");

  const comments = post.comments || [];

  const isMine = post.author === "Trương Hữu Của";

  const avatar = `${import.meta.env.BASE_URL}Mandan.jpg`;

  function handleComment(e) {
    e.preventDefault();

    if (!comment.trim()) return;

    onComment(post.id, comment.trim());
    setComment("");
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(
        `${post.author}\n${post.content}`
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
            alt="Avatar"
          />
        ) : (
          <div className="default-avatar">
            {post.author?.charAt(0)}
          </div>
        )}

        <div className="post-user">
          <strong>
            {isMine
              ? localStorage.getItem("profileName") ??
                post.author
              : post.author}
          </strong>

          <small>{post.time || "Bài viết"} · 🌐</small>
        </div>

        {isMine && onDeletePost && (
          <button
            className="delete-post"
            onClick={() => onDeletePost(post.id)}
          >
            🗑️
          </button>
        )}
      </div>

      {/* Nội dung */}
      <p className="social-post-content">
        {post.content}
      </p>

      {/* Hình ảnh */}
      {post.image && (
        <img
          className="social-post-image"
          src={post.image}
          alt="Ảnh bài viết"
        />
      )}

      {/* Thống kê */}
      <div className="social-post-stats">
        <span>❤️ {post.likes} lượt thích</span>

        <span
          className="comment-count"
          onClick={() => setShowComments(!showComments)}
        >
          {comments.length} bình luận
        </span>
      </div>

      {/* Các nút tương tác */}
      <div className="social-post-actions">
        <button
          className={post.liked ? "liked" : ""}
          onClick={() => onLike(post.id)}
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
            <div className="comment-item" key={item.id}>
              <img
                className="comment-avatar"
                src={avatar}
                alt="Avatar"
              />

              <div className="comment-body">
                <strong>{item.author}</strong>
                <p>{item.content}</p>
                <small>{item.time}</small>
              </div>

              <button
                className="delete-comment"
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
              alt="Avatar"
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
    </article>
  );
}

export default PostCard;
