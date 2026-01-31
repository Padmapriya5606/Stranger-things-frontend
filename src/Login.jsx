import React, { useState, useEffect } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [showWall, setShowWall] = useState(false);
  const [activeLetter, setActiveLetter] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [welcomeText, setWelcomeText] = useState('');

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  // P-A-D-M-A-P-R-I-Y-A
  const targetMessage = "PADMAPRIYA";
  const sequence = [15, 0, 3, 12, 0, 15, 17, 8, 24, 0];

  useEffect(() => {
    // Phase 1: Show background only for 2 seconds (User requested 2s)
    const initialDelay = setTimeout(() => {
      setShowWall(true);
    }, 2000);

    return () => clearTimeout(initialDelay);
  }, []);

  useEffect(() => {
    if (!showWall) return;

    // Phase 2: Start blinking sequence after wall appears (plus small transition delay)
    let currentIndex = 0;
    // Wait 1s after wall appears to start blinking
    const startBlinkingTimer = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex >= sequence.length) {
          clearInterval(interval);
          setActiveLetter(null);

          // Phase 3: Finale - Flash All Lights
          let flashCount = 0;
          const flashInterval = setInterval(() => {
            // Flash all lights active
            setActiveLetter('ALL'); // We will handle 'ALL' in render logic
            setTimeout(() => setActiveLetter(null), 80); // Super fast flash off
            flashCount++;

            if (flashCount > 5) { // Flash 5 times
              clearInterval(flashInterval);
              // Phase 4: Show Result
              setTimeout(() => {
                setShowLogin(true);
                setWelcomeText(targetMessage);
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
              }, 500);
            }
          }, 100); // Rapid flashing interval

          return;
        }

        const letterIndex = sequence[currentIndex];
        setActiveLetter(alphabet[letterIndex]);

        setTimeout(() => {
          setActiveLetter(null);
        }, 250); // Shorter blink duration

        currentIndex++;
      }, 300); // Much Faster Interval (300ms)

      return () => clearInterval(interval);
    }, 1500); // Delay start of blinking by 1.5s after wall fade-in

    return () => clearTimeout(startBlinkingTimer);
  }, [showWall]);

  const handleLogin = () => {
    // Navigate to next page (Signup)
    if (onLogin) onLogin();
  };

  return (
    <div className="wall-container">
      {/* Floating Particles/Spores */}
      <div className="spores"></div>

      {/* Rectangular Frame - Conditionally rendered or class toggled for fade in */}
      <div className={`wall-frame ${showWall ? 'visible' : ''}`}>
        <div className="alphabet-wall">
          {/* Wires SVG Overlay */}
          <svg className="wires" viewBox="0 0 800 400" preserveAspectRatio="none">
            <path d="M50,50 Q100,80 150,50 T250,50 T350,50 T450,50 T550,50 T650,50 T750,50" stroke="#111" fill="none" strokeWidth="3" />
            <path d="M50,150 Q100,180 150,150 T250,150 T350,150 T450,150 T550,150 T650,150 T750,150" stroke="#111" fill="none" strokeWidth="3" />
            <path d="M50,250 Q100,280 150,250 T250,250 T350,250 T450,250 T550,250 T650,250 T750,250" stroke="#111" fill="none" strokeWidth="3" />
          </svg>

          <div className="letters-grid">
            {alphabet.map((letter, index) => (
              <div key={letter} className={`letter-container ${activeLetter === letter || activeLetter === 'ALL' ? 'active' : ''}`}>
                <div className={`bulb bulb-${index % 4}`}></div>
                <span className="char">{letter}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outcome Section Below the Frame */}
      {showLogin && (
        <div className="final-login fade-in">
          <h1 className="welcome-text">{welcomeText}</h1>
          <button onClick={handleLogin} className="st-button">LOGIN</button>
        </div>
      )}
    </div>
  );
};

export default Login;
