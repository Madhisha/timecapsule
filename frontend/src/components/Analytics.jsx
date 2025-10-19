import React from "react";

export default function Analytics({ receivedCapsules, sentCapsules }) {
  const totalReceived = receivedCapsules.length;
  const unlockedReceived = receivedCapsules.filter((c) => c.unlocked).length;
  const upcomingReceived = totalReceived - unlockedReceived;
  
  const totalSent = sentCapsules.length;
  const unlockedSent = sentCapsules.filter((c) => c.unlocked).length;
  const upcomingSent = totalSent - unlockedSent;

  const stats = [
    {
      title: "📥 Received Capsules",
      total: totalReceived,
      unlocked: unlockedReceived,
      pending: upcomingReceived,
      color: "linear-gradient(135deg, #44318D 0%, #2A1B3D 100%)",
      bgColor: "rgba(68, 49, 141, 0.15)"
    },
    {
      title: "📤 Sent Capsules",
      total: totalSent,
      unlocked: unlockedSent,
      pending: upcomingSent,
      color: "linear-gradient(135deg, #D83F87 0%, #E98074 100%)",
      bgColor: "rgba(216, 63, 135, 0.15)"
    },
    {
      title: "🌟 Total Impact",
      total: totalReceived + totalSent,
      unlocked: unlockedReceived + unlockedSent,
      pending: upcomingReceived + upcomingSent,
      color: "linear-gradient(135deg, #E98074 0%, #A4B3B6 100%)",
      bgColor: "rgba(164, 179, 182, 0.15)"
    }
  ];

  return (
    <div className="analytics-dashboard">
      <div className="analytics-header">
        <p className="analytics-subtitle">Track your memories across time!!!</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ background: stat.bgColor }}>
            <div className="stat-header">
              <h3 className="stat-title">{stat.title}</h3>
              <div className="stat-total" style={{ background: stat.color }}>
                {stat.total}
              </div>
            </div>
            <div className="stat-details">
              <div className="stat-item">
                <span className="stat-label">🔓 Unlocked</span>
                <span className="stat-value">{stat.unlocked}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">⏳ Pending</span>
                <span className="stat-value">{stat.pending}</span>
              </div>
            </div>
            <div className="stat-progress">
              <div 
                className="stat-progress-bar"
                style={{ 
                  width: stat.total > 0 ? `${(stat.unlocked / stat.total) * 100}%` : '0%',
                  background: stat.color
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h3 className="section-title">🕒 Recent Activity</h3>
        <div className="activity-list">
          {[...receivedCapsules, ...sentCapsules]
            .sort((a, b) => b.createdAt.toDate() - a.createdAt.toDate())
            .slice(0, 5)
            .map((capsule, index) => (
              <div key={index} className="activity-item">
                <div className="activity-icon">
                  {receivedCapsules.includes(capsule) ? "📥" : "📤"}
                </div>
                <div className="activity-content">
                  <p className="activity-title">{capsule.title}</p>
                  <p className="activity-time">
                    {capsule.createdAt.toDate().toLocaleDateString()}
                  </p>
                </div>
                <div className={`activity-status ${capsule.unlocked ? 'unlocked' : 'locked'}`}>
                  {capsule.unlocked ? "🔓" : "🔒"}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}