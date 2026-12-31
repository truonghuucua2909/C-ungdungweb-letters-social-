import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <section className="route-card">
      <h2>Giới thiệu Letters Social Mini 5.0</h2>

      <p>
        Letters Social Mini là mạng xã hội mini
        giúp chia sẻ hình ảnh, bài viết và lưu giữ
        những khoảnh khắc đáng nhớ.
      </p>

      <h3>Thông tin sinh viên</h3>

      <p>Họ và tên: Trương Hữu Của</p>
      <p>Ngành: Công nghệ thông tin</p>
      <p>Môn học: Ứng dụng Web</p>

      <h3>Công nghệ sử dụng</h3>

      <ul>
        <li>ReactJS</li>
        <li>React Router DOM</li>
        <li>Leaflet và OpenStreetMap</li>
        <li>LocalStorage</li>
        <li>HTML, CSS, JavaScript</li>
      </ul>

      <Link to="/">Quay về bảng tin</Link>
    </section>
  );
}