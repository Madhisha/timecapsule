import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, where, onSnapshot, doc, updateDoc } from "firebase/firestore";
import CapsuleCard from "./CapsuleCard";

export default function Dashboard({ user }) {
  const [receivedCapsules, setReceivedCapsules] = useState([]);
  const [sentCapsules, setSentCapsules] = useState([]);
  const [activeTab, setActiveTab] = useState("received");

  useEffect(() => {
    if (!user) return;
    
    // Query for capsules received by the user
    const receivedQuery = query(
      collection(db, "capsules"), 
      where("recipientEmail", "==", user.email)
    );
    const unsubReceived = onSnapshot(receivedQuery, (snap) => {
      setReceivedCapsules(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    // Query for capsules sent by the user
    const sentQuery = query(
      collection(db, "capsules"), 
      where("senderEmail", "==", user.email)
    );
    const unsubSent = onSnapshot(sentQuery, (snap) => {
      setSentCapsules(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubReceived();
      unsubSent();
    };
  }, [user]);

  const unlockCapsule = async (capsule) => {
    await updateDoc(doc(db, "capsules", capsule.id), { unlocked: true });
  };

  // Analytics
  const totalReceived = receivedCapsules.length;
  const unlockedReceived = receivedCapsules.filter((c) => c.unlocked).length;
  const upcomingReceived = totalReceived - unlockedReceived;
  
  const totalSent = sentCapsules.length;
  const unlockedSent = sentCapsules.filter((c) => c.unlocked).length;
  const upcomingSent = totalSent - unlockedSent;

  const currentCapsules = activeTab === "received" ? receivedCapsules : sentCapsules;

  return (
    <div>
      {/* Analytics Section */}
      <div className="glass-card">
        <h2 className="dashboard-title" style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>
          📊 Your Analytics
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div style={{ textAlign: 'center', color: 'white' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#4ecdc4' }}>📥 Received</h3>
            <p>Total: {totalReceived}</p>
            <p>Unlocked: {unlockedReceived}</p>
            <p>Upcoming: {upcomingReceived}</p>
          </div>
          <div style={{ textAlign: 'center', color: 'white' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#ff6b6b' }}>📤 Sent</h3>
            <p>Total: {totalSent}</p>
            <p>Unlocked: {unlockedSent}</p>
            <p>Pending: {upcomingSent}</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0 1rem 0' }}>
        <button
          className={`tab-button ${activeTab === "received" ? "active" : ""}`}
          onClick={() => setActiveTab("received")}
          style={{
            background: activeTab === "received" ? "linear-gradient(45deg, #4ecdc4, #38a169)" : "rgba(255, 255, 255, 0.1)",
            color: "white",
            border: "none",
            padding: "0.75rem 1.5rem",
            margin: "0 0.5rem",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontWeight: "600"
          }}
        >
          📥 Received ({totalReceived})
        </button>
        <button
          className={`tab-button ${activeTab === "sent" ? "active" : ""}`}
          onClick={() => setActiveTab("sent")}
          style={{
            background: activeTab === "sent" ? "linear-gradient(45deg, #ff6b6b, #ff8e53)" : "rgba(255, 255, 255, 0.1)",
            color: "white",
            border: "none",
            padding: "0.75rem 1.5rem",
            margin: "0 0.5rem",
            borderRadius: "12px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            fontWeight: "600"
          }}
        >
          📤 Sent ({totalSent})
        </button>
      </div>

      <h2 className="dashboard-title">
        {activeTab === "received" ? "📥 Capsules for You" : "📤 Capsules You've Sent"}
      </h2>
      
      {currentCapsules.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', color: 'white' }}>
          <p style={{ fontSize: '1.2rem', margin: '2rem 0' }}>
            {activeTab === "received" 
              ? "📭 No capsules received yet! Ask someone to send you one." 
              : "📭 No capsules sent yet! Create your first one above."}
          </p>
        </div>
      ) : (
        <div className="capsules-grid">
          {currentCapsules.map((capsule) => (
            <CapsuleCard 
              key={capsule.id} 
              capsule={capsule} 
              onUnlock={unlockCapsule}
              showSender={activeTab === "received"}
              showRecipient={activeTab === "sent"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
