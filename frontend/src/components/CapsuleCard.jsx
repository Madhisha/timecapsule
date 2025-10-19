import React, { useEffect, useState } from "react";

export default function CapsuleCard({ capsule, onUnlock, showSender = false, showRecipient = false }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unlockDate = capsule.unlockDate.toDate();
  const diffMs = unlockDate - now;
  const canUnlock = diffMs <= 0;

  const formatTimeRemaining = (ms) => {
    if (ms <= 0) return "Ready to unlock!";
    
    const days = Math.floor(ms / (1000 * 60 * 60 * 24));
    const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);

    if (days > 0) return `${days}d ${hours}h ${minutes}m remaining`;
    if (hours > 0) return `${hours}h ${minutes}m ${seconds}s remaining`;
    if (minutes > 0) return `${minutes}m ${seconds}s remaining`;
    return `${seconds}s remaining`;
  };

  return (
    <div className="capsule-card">
      <h3 className="capsule-title">📦 {capsule.title}</h3>
      
      {/* Show sender info if viewing received capsules */}
      {showSender && (
        <p style={{ color: '#4ecdc4', fontSize: '0.9rem', margin: '0.5rem 0', fontWeight: '600' }}>
          📧 From: {capsule.senderEmail}
        </p>
      )}
      
      {/* Show recipient info if viewing sent capsules */}
      {showRecipient && (
        <p style={{ color: '#ff6b6b', fontSize: '0.9rem', margin: '0.5rem 0', fontWeight: '600' }}>
          📧 To: {capsule.recipientEmail}
        </p>
      )}
      
      <p className="capsule-unlock-date">
        🗓️ Unlocks: {unlockDate.toLocaleString()}
      </p>

      {!capsule.unlocked ? (
        <>
          <div className={`capsule-status ${canUnlock ? 'ready' : 'locked'} ${!canUnlock ? 'countdown' : ''}`}>
            {canUnlock ? '🔓 Ready to unlock!' : `🔒 ${formatTimeRemaining(diffMs)}`}
          </div>
          {showSender && (
            <button 
              className="unlock-button" 
              onClick={() => onUnlock(capsule)} 
              disabled={!canUnlock}
              style={{
                background: canUnlock 
                  ? 'linear-gradient(45deg, #FF4B9A, #FFB084)' 
                  : 'linear-gradient(45deg, rgba(68, 49, 141, 0.5), rgba(42, 27, 61, 0.5))',
                border: 'none',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: '15px',
                fontWeight: '600',
                cursor: canUnlock ? 'pointer' : 'not-allowed',
                width: '100%',
                transition: 'all 0.3s ease',
                fontSize: '1.1rem',
                boxShadow: canUnlock 
                  ? '0 8px 25px rgba(255, 75, 154, 0.4)' 
                  : '0 4px 15px rgba(0, 0, 0, 0.2)',
                transform: canUnlock ? 'none' : 'none',
                opacity: canUnlock ? 1 : 0.7
              }}
              onMouseEnter={(e) => {
                if (canUnlock) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 15px 35px rgba(255, 75, 154, 0.6)';
                  e.target.style.background = 'linear-gradient(45deg, #FF6BB3, #FFC299)';
                }
              }}
              onMouseLeave={(e) => {
                if (canUnlock) {
                  e.target.style.transform = 'none';
                  e.target.style.boxShadow = '0 8px 25px rgba(255, 75, 154, 0.4)';
                  e.target.style.background = 'linear-gradient(45deg, #FF4B9A, #FFB084)';
                }
              }}
            >
              {canUnlock ? '🚀 Unlock Now' : '⏳ Locked'}
            </button>
          )}
          {showRecipient && (
            <div style={{ 
              background: 'rgba(255, 107, 107, 0.1)', 
              padding: '0.75rem', 
              borderRadius: '8px', 
              margin: '1rem 0',
              color: '#ff6b6b',
              fontSize: '0.9rem',
              fontWeight: '600'
            }}>
              📤 Waiting for recipient to unlock
            </div>
          )}
        </>
      ) : (
        <>
          <div className="capsule-status ready">
            Unlocked!
          </div>
          <div className="capsule-message">
            💌 {capsule.message}
          </div>
          {capsule.fileURL && (
            <a 
              href={capsule.fileURL} 
              target="_blank" 
              rel="noreferrer"
              className="file-link"
              style={{
                display: 'inline-block',
                background: 'linear-gradient(45deg, #5A47C7, #FF4B9A)',
                color: 'white',
                textDecoration: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '12px',
                marginTop: '1rem',
                transition: 'all 0.3s ease',
                fontWeight: '600',
                boxShadow: '0 8px 20px rgba(90, 71, 199, 0.4)',
                border: 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.boxShadow = '0 12px 30px rgba(90, 71, 199, 0.6)';
                e.target.style.background = 'linear-gradient(45deg, #6B59D4, #FF6BB3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'none';
                e.target.style.boxShadow = '0 8px 20px rgba(90, 71, 199, 0.4)';
                e.target.style.background = 'linear-gradient(45deg, #5A47C7, #FF4B9A)';
              }}
            >
              📎 View Attached File
            </a>
          )}
        </>
      )}
    </div>
  );
}
