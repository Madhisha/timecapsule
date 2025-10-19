import React, { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { uploadToCloudinary } from "../utils/cloudinary";

export default function CapsuleForm() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [unlockDate, setUnlockDate] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!auth.currentUser) return alert("Please sign in first.");

    setIsLoading(true);
    try {
      let fileURL = "";
      if (file) {
        fileURL = await uploadToCloudinary(file);
      }

      // Store capsule in Firestore
      const docRef = await addDoc(collection(db, "capsules"), {
        senderEmail: auth.currentUser.email,
        recipientEmail,
        title,
        message,
        fileURL,
        unlockDate: Timestamp.fromDate(new Date(unlockDate)),
        createdAt: Timestamp.now(),
        unlocked: false,
      });

      alert("🎉 Time capsule created successfully!");
      setTitle("");
      setMessage("");
      setFile(null);
      setUnlockDate("");
      setRecipientEmail("");
    } catch (err) {
      console.error(err);
      alert("Error creating capsule: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="capsule-form"
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '25px',
        padding: '2rem',
        boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1)',
        transition: 'all 0.3s ease',
        maxWidth: '600px',
        margin: '2rem auto'
      }}
    >
      <h2 
        className="form-title"
        style={{
          color: 'white',
          marginBottom: '2rem',
          fontSize: '2.2rem',
          fontWeight: '700',
          textAlign: 'center',
          background: 'linear-gradient(45deg, #D83F87, #E98074)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
      >
        Create Time Capsule
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-input"
          placeholder="Give your capsule a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '1.2rem',
            margin: '1rem 0',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '15px',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#D83F87';
            e.target.style.boxShadow = '0 0 0 4px rgba(216, 63, 135, 0.15)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'none';
          }}
        />
        <textarea
          className="form-textarea"
          placeholder="Write a message to send to the future..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '1.2rem',
            margin: '1rem 0',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '15px',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            minHeight: '120px',
            resize: 'vertical'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#D83F87';
            e.target.style.boxShadow = '0 0 0 4px rgba(216, 63, 135, 0.15)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'none';
          }}
        />
        <input
          className="form-input"
          type="email"
          placeholder="Recipient's email (another user's email)"
          value={recipientEmail}
          onChange={(e) => setRecipientEmail(e.target.value)}
          required
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '1.2rem',
            margin: '1rem 0',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '15px',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#D83F87';
            e.target.style.boxShadow = '0 0 0 4px rgba(216, 63, 135, 0.15)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'none';
          }}
        />
        <div 
          className="file-input"
          style={{
            width: '100%',
            padding: '1.5rem',
            margin: '1rem 0',
            border: '3px dashed rgba(255, 255, 255, 0.3)',
            borderRadius: '15px',
            background: 'rgba(233, 128, 116, 0.1)',
            textAlign: 'center',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            backdropFilter: 'blur(10px)'
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.target.style.borderColor = '#D83F87';
              e.target.style.background = 'rgba(216, 63, 135, 0.2)';
              e.target.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            e.target.style.background = 'rgba(233, 128, 116, 0.1)';
            e.target.style.transform = 'none';
          }}
        >
          <input 
            type="file" 
            onChange={(e) => setFile(e.target.files[0])}
            style={{ display: 'none' }}
            id="file-upload"
            disabled={isLoading}
          />
          <label 
            htmlFor="file-upload" 
            style={{ 
              cursor: isLoading ? 'not-allowed' : 'pointer', 
              color: 'white', 
              fontWeight: '600' 
            }}
          >
            📎 {file ? file.name : 'Attach a file (optional)'}
          </label>
        </div>
        <label 
          className="date-label"
          style={{
            display: 'block',
            color: 'white',
            margin: '1.5rem 0 0.5rem 0',
            fontWeight: '600',
            fontSize: '1.1rem'
          }}
        >
          🗓️ When should this capsule unlock?
        </label>
        <input
          className="form-input"
          type="datetime-local"
          value={unlockDate}
          onChange={(e) => setUnlockDate(e.target.value)}
          required
          disabled={isLoading}
          style={{
            width: '100%',
            padding: '1.2rem',
            margin: '1rem 0',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '15px',
            fontSize: '1rem',
            transition: 'all 0.3s ease',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
            background: 'rgba(255, 255, 255, 0.1)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            colorScheme: 'dark'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#D83F87';
            e.target.style.boxShadow = '0 0 0 4px rgba(216, 63, 135, 0.15)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            e.target.style.boxShadow = 'none';
            e.target.style.transform = 'none';
          }}
        />
        <button 
          className="submit-button" 
          type="submit"
          disabled={isLoading}
          style={{ 
            background: 'linear-gradient(45deg, #D83F87, #E98074)',
            color: 'white',
            border: 'none',
            padding: '1.2rem 2rem',
            borderRadius: '15px',
            fontSize: '1.2rem',
            fontWeight: '700',
            cursor: isLoading ? 'not-allowed' : 'pointer',
            width: '100%',
            transition: 'all 0.3s ease',
            marginTop: '2rem',
            boxShadow: '0 8px 25px rgba(216, 63, 135, 0.4)',
            opacity: isLoading ? 0.7 : 1 
          }}
          onMouseEnter={(e) => {
            if (!isLoading) {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 15px 40px rgba(216, 63, 135, 0.6)';
              e.target.style.background = 'linear-gradient(45deg, #FF4B9A, #FFB084)';
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading) {
              e.target.style.transform = 'none';
              e.target.style.boxShadow = '0 8px 25px rgba(216, 63, 135, 0.4)';
              e.target.style.background = 'linear-gradient(45deg, #D83F87, #E98074)';
            }
          }}
        >
          {isLoading ? "Creating..." : "Create Capsule"}
        </button>
      </form>
    </div>
  );
}
