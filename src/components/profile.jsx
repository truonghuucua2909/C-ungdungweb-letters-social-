function Profile({ posts }) {
  return (
    <div className="profile">
      <div className="profile-info">
        <div className="profile-avatar">A</div>

        <h2>Trương Hữu Của</h2>
        <p>Sinh viên Công nghệ thông tin</p>
        <p>📍 TP. Hồ Chí Minh</p>
        <p>Yêu thích lập trình, nghe nhạc và du lịch.</p>
      </div>

      <div className="profile-posts">
        <h3>Bài viết của tôi</h3>

        {posts.slice(0, 2).map(post => (
          <div className="profile-post" key={post.id}>
            <strong>{post.name}</strong>
            <p>{post.content}</p>
            <small>{post.likes} lượt thích</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;