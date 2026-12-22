
import { useState } from "react";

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

  const avatar = `${import.meta.env.BASE_URL}Mandan.jpg`;

  return (
    <header className="modern-header">

      {/* Logo */}
      <div
        className="header-brand"
        onClick={() => setPage("feed")}
      >
        <div className="brand-logo">LS</div>

        <div>
          <h1>Letters Social</h1>
          <span>Manchester United Edition</span>
        </div>
      </div>

      {/* Tìm kiếm */}
      <div className="header-search">
        <span>🔍</span>

        <input
          type="text"
          placeholder="Tìm kiếm bài viết..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage("feed");
          }}
        />
      </div>

      {/* Điều hướng */}
      <nav className="header-navigation">
        <button
          className={page === "feed" ? "nav-active" : ""}
          onClick={() => setPage("feed")}
          title="Bảng tin"
        >
          🏠
        </button>

        <button
          className={page === "profile" ? "nav-active" : ""}
          onClick={() => setPage("profile")}
          title="Trang cá nhân"
        >
          👤
        </button>
      </nav>

      {/* Công cụ */}
      <div className="header-tools">

        {/* Dark Mode */}
        <button
          className="header-icon"
          onClick={() => setDarkMode(!darkMode)}
          title="Đổi chế độ sáng tối"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Thông báo */}
        <div className="notification-wrapper">
          <button
            className="header-icon"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            title="Thông báo"
          >
            🔔
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <h3>Thông báo</h3>

              <div className="notification-item">
                <span>🎉</span>
                <div>
                  <strong>Chào mừng bạn!</strong>
                  <p>
                    Chào mừng đến với Letters Social.
                  </p>
                </div>
              </div>

              <div className="notification-item">
                <span>⚽</span>
                <div>
                  <strong>Manchester United</strong>
                  <p>Glory Glory Man United!</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Avatar */}
        <img
          className="header-avatar"
          src={avatar}
          alt="Trang cá nhân"
          onClick={() => setPage("profile")}
        />
      </div>
    </header>
  );
}

export default Header;
