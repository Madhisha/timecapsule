import React from "react";

export default function Navigation({ activeTab, setActiveTab, user, onSignOut, onNavClick }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "create", label: "Create Capsule", icon: "✨" },
    { id: "received", label: "Received", icon: "📥" },
    { id: "sent", label: "Sent", icon: "📤" },
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    if (onNavClick) onNavClick(); // Close sidebar after navigation
  };

  return (
    <div className="navigation-container">
      {/* User Profile Section */}
      <div className="user-profile">
        <div className="user-avatar">
          {user.email.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <p className="user-email">{user.email}</p>
          <p className="user-status">Time Traveler</p>
        </div>
        <button className="sign-out-btn" onClick={onSignOut}>
          Sign Out
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="nav-menu">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? "active" : ""}`}
            onClick={() => handleNavClick(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}