
import PostCard from "./PostCard";

function NewsFeed({
  posts = [],
  onLike,
  onComment,
  onDeleteComment,
  onDeletePost,
}) {
  return (
    <div className="feed">
      <h2>Bảng tin</h2>

      {posts.length === 0 && (
        <p>Chưa có bài viết nào.</p>
      )}

      {posts.map((post) => (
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
  );
}

export default NewsFeed;
