import React, { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

export default function Auth({ user, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      if (mode === "signup") {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        setUser(cred.user);
      } else {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        setUser(cred.user);
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleAuth}>
        <h3 className="auth-title">
          {mode === "signup" ? "Create Your Account" : "Welcome Back"}
        </h3>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', textAlign: 'center', marginBottom: '2rem', marginTop: '0.2rem' }}>
          {mode === "signup" 
            ? "Start your journey through time" 
            : "Continue your time travel adventure"}
        </p>
        
        <input
          className="auth-input"
          type="email"
          placeholder="✉️ Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
        
        <div className="password-input-container">
          <input
            className="auth-input with-icon"
            type={showPassword ? "text" : "password"}
            placeholder="🔒 Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={togglePasswordVisibility}
            aria-label={showPassword ? "Hide password" : "Show password"}
            disabled={isLoading}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>
        
        <button 
          className="auth-button" 
          type="submit"
          disabled={isLoading}
          style={{ opacity: isLoading ? 0.7 : 1 }}
        >
          {isLoading ? "⏳ Please wait..." : (mode === "signup" ? "Create Account" : "Sign In")}
        </button>
        
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', margin: '2rem 0 0 0', textAlign: 'center' }}>
          {mode === "signup" ? "Already have an account?" : "Don't have an account?"}
        </p>
        
        <button
          className="auth-toggle"
          type="button"
          onClick={() => setMode(mode === "signup" ? "login" : "signup")}
          disabled={isLoading}
        >
          {mode === "signup" ? "Sign in instead" : "Create new account"}
        </button>
      </form>
    </div>
  );
}
