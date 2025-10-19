import React from "react";
import CapsuleCard from "./CapsuleCard";

export default function CapsuleList({ capsules, onUnlock, title, emptyMessage, showSender = false, showRecipient = false }) {
  return (
    <div className="capsule-list">
      <div className="list-header">
        <h2 className="list-title">{title}</h2>
        <div className="list-count">
          {capsules.length} {capsules.length === 1 ? 'capsule' : 'capsules'}
        </div>
      </div>
      
      {capsules.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3 className="empty-title">No capsules here yet</h3>
          <p className="empty-message">{emptyMessage}</p>
        </div>
      ) : (
        <div className="capsules-grid">
          {capsules.map((capsule) => (
            <CapsuleCard 
              key={capsule.id} 
              capsule={capsule} 
              onUnlock={onUnlock}
              showSender={showSender}
              showRecipient={showRecipient}
            />
          ))}
        </div>
      )}
    </div>
  );
}