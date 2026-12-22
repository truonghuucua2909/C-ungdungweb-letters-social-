
import { useState } from "react";
import { profileAvatar } from "../data/posts";

function Header({
  page,
  setPage,
  darkMode,
  setDarkMode,
  search,
  setSearch,
}) {
  const [showNotifications, setShowNotifications] =
    useState(false);

  return (
    <header className="modern-header">
      <div className="header-inner">

        {/* Logo website */}
        <button
          className="header-brand"
          onClick={() => setPage("feed")}
        >
          <span className="brand-logo">
            L<span>.</span>
          </span>

          <span>
            letters
            <span className="brand-accent">
              social
            </span>
          </span>
        </button>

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

        {/* Thanh điều hướng */}
        <nav className="header-navigation">

          <button
            className={
              page === "feed" ? "nav-active" : ""
            }
            onClick={() => setPage("feed")}
          >
            <span>🏠</span>
            Bảng tin
          </button>

          <button
            className={
              page === "profile" ? "nav-active" : ""
            }
            onClick={() => setPage("profile")}
          >
            <span>👤</span>
            Trang cá nhân
          </button>

        </nav>

        {/* Công cụ */}
        <div className="header-tools">

          {/* Dark Mode */}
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
          <button
            className="avatar-button"
            onClick={() => setPage("profile")}
            title="Trang cá nhân"
          >
            <img
              className="header-avatar"
              src={profileAvatar}
              alt="Ảnh đại diện"
            />
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;
