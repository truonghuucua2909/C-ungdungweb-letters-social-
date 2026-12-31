import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { profileAvatar } from "../data/posts";

function Header({
  darkMode,
  setDarkMode,
  search,
  setSearch,
}) {
  const [showNotifications, setShowNotifications] =
    useState(false);

  const navClass = ({ isActive }) =>
    isActive ? "nav-active" : "";

  return (
    <header className="modern-header">
      <div className="header-inner">

        {/* Logo */}
        <Link to="/" className="header-brand">
          <span className="brand-logo">
            L<span>.</span>
          </span>

          <span>
            letters
            <span className="brand-accent">
              social
            </span>
          </span>
        </Link>

        {/* Thanh tìm kiếm */}
        <div className="header-search">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Tìm kiếm trên Letters"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Menu điều hướng */}
        <nav className="header-navigation">

          <NavLink
            to="/"
            end
            className={navClass}
          >
            <span>🏠</span>
            Bảng tin
          </NavLink>

          <NavLink
            to="/create"
            className={navClass}
          >
            <span>✍️</span>
            Đăng bài
          </NavLink>

          <NavLink
            to="/map"
            className={navClass}
          >
            <span>📍</span>
            Bản đồ
          </NavLink>

          <NavLink
            to="/profile"
            className={navClass}
          >
            <span>👤</span>
            Cá nhân
          </NavLink>

          <NavLink
            to="/about"
            className={navClass}
          >
            <span>ℹ️</span>
            Giới thiệu
          </NavLink>

        </nav>

        {/* Công cụ */}
        <div className="header-tools">

          {/* Chế độ tối */}
          <button
            className="header-icon"
            onClick={() => setDarkMode(!darkMode)}
            title="Chuyển chế độ sáng tối"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Thông báo */}
          <div className="notification-wrapper">
            <button
              className="header-icon"
              title="Thông báo"
              onClick={() =>
                setShowNotifications(!showNotifications)
              }
            >
              🔔
            </button>

            {showNotifications && (
              <div className="notification-dropdown">
                <h3>Thông báo</h3>

                <p>
                  Chào mừng bạn đến với Letters Social!
                </p>

                <small>
                  Chưa có thông báo mới.
                </small>
              </div>
            )}
          </div>

          {/* Ảnh đại diện */}
          <Link
            to="/profile"
            className="avatar-button"
            title="Trang cá nhân"
          >
            <img
              className="header-avatar"
              src={profileAvatar}
              alt="Ảnh đại diện"
            />
          </Link>

        </div>
      </div>
    </header>
  );
}

export default Header;