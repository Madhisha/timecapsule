import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import Auth from "./components/Auth";
import Navigation from "./components/Navigation";
import CapsuleForm from "./components/CapsuleForm";
import Analytics from "./components/Analytics";
import CapsuleList from "./components/CapsuleList";
import { collection, query, where, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [receivedCapsules, setReceivedCapsules] = useState([]);
  const [sentCapsules, setSentCapsules] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, setUser);
    return unsub;
  }, []);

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

  const handleSignOut = async () => {
    await signOut(auth);
    setUser(null);
    setActiveTab("dashboard");
  };

  const unlockCapsule = async (capsule) => {
    await updateDoc(doc(db, "capsules", capsule.id), { unlocked: true });
  };

  if (!user) {
    return (
      <div className="app-container">
        <div className="app-header">
          <h1 className="app-title">⏳ Time Capsule</h1>
        </div>
        <div className="auth-container">
          <div className="glass-card">
            <Auth user={user} setUser={setUser} />
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Analytics receivedCapsules={receivedCapsules} sentCapsules={sentCapsules} />;
      case "create":
        return <CapsuleForm />;
      case "received":
        return (
          <CapsuleList
            capsules={receivedCapsules}
            onUnlock={unlockCapsule}
            title="📥 Received Capsules"
            emptyMessage="No one has sent you a time capsule yet. Share your email with friends!"
            showSender={true}
          />
        );
      case "sent":
        return (
          <CapsuleList
            capsules={sentCapsules}
            onUnlock={unlockCapsule}
            title="📤 Sent Capsules"
            emptyMessage="You haven't sent any time capsules yet. Create your first one!"
            showRecipient={true}
          />
        );
      default:
        return <Analytics receivedCapsules={receivedCapsules} sentCapsules={sentCapsules} />;
    }
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <button 
          className="menu-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${sidebarOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
        <h1 className="app-title">⏳ Time Capsule</h1>
      </div>
      
      <div className="main-content">
        <div className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <Navigation 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            user={user} 
            onSignOut={handleSignOut}
            onNavClick={() => setSidebarOpen(false)}
          />
        </div>
        
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}
        
        <div className="content-area">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
