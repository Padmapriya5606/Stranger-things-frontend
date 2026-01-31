import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import CursorTrail from './CursorTrail';
import strangerBg from './assets/stranger-wide.png';

function App() {
  const [view, setView] = useState('login'); // 'login' or 'signup'

  const appStyle = {
    backgroundImage: `url(${strangerBg})`,
    backgroundSize: '100% 100%',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    width: '100vw',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  return (
    <div style={appStyle}>
      <CursorTrail />
      {/* Reduced overlay opacity to make image "clear" */}
      <div className="overlay" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.2)',
        zIndex: 1
      }}></div>

      {/* View Navigation */}
      {view === 'login' && <Login onLogin={() => setView('signup')} />}
      {view === 'signup' && <Signup />}
    </div>
  );
}

export default App;
