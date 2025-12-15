import { useState } from 'react';
import './App.css';

function App() {
  const [features, setFeatures] = useState({
    wallhack: false,
    aimbot: false,
    skinchanger: false
  });

  const [injectStatus, setInjectStatus] = useState('IDLE');
  const [consoleLog, setConsoleLog] = useState({ text: '', type: '' });

  const toggleFeature = (key) => {
    // УБРАЛ БЛОКИРОВКУ - ТЕПЕРЬ РАБОТАЕТ ВСЕГДА
    setFeatures(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleInject = () => {
    if (injectStatus !== 'IDLE') return;

    setInjectStatus('PROCESSING');
    setConsoleLog({ text: 'Searching for cs2.exe process...', type: 'neutral' });

    setTimeout(() => {
      setConsoleLog({ text: 'Injecting aimbot.dll...', type: 'warning' });
    }, 2000);

    setTimeout(() => {
      setConsoleLog({ text: 'Bypassing Anti-Cheat...', type: 'warning' });
    }, 4000);

    setTimeout(() => {
      setInjectStatus('SUCCESS');
      setConsoleLog({ text: 'INJECTION SUCCESSFUL!', type: 'success' });
      downloadFile();
    }, 6000);
  };

  const downloadFile = () => {
    const element = document.createElement("a");
    const file = new Blob(["BINARY_PAYLOAD_FAKE_DATA"], {type: 'application/octet-stream'});
    element.href = URL.createObjectURL(file);
    element.download = "Loader_Setup.exe"; 
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="main-wrapper">
      
      <div className="header-container">
        <h1 className="title-text">
          AIMWARE <span className="highlight">CRACKED</span>
        </h1>
        <div className="version-badge">SYSTEM VERSION 2.0</div>
      </div>

      <div className="cheat-interface">
        
        <div className="toggles-list">
          <div 
            className={`list-item ${features.wallhack ? 'active' : ''}`}
            onClick={() => toggleFeature('wallhack')}
          >
            <span className="item-label">Wallhack (ESP)</span>
            <div className={`switch-container ${features.wallhack ? 'on' : ''}`}>
              <div className="switch-circle"></div>
            </div>
          </div>

          <div 
            className={`list-item ${features.aimbot ? 'active' : ''}`}
            onClick={() => toggleFeature('aimbot')}
          >
            <span className="item-label">AimBot (Legit/Rage)</span>
            <div className={`switch-container ${features.aimbot ? 'on' : ''}`}>
              <div className="switch-circle"></div>
            </div>
          </div>

          <div 
            className={`list-item ${features.skinchanger ? 'active' : ''}`}
            onClick={() => toggleFeature('skinchanger')}
          >
            <span className="item-label">SkinChanger</span>
            <div className={`switch-container ${features.skinchanger ? 'on' : ''}`}>
              <div className="switch-circle"></div>
            </div>
          </div>
        </div>

        <div className="action-area">
          <p className="install-label">INSTALL CHEAT</p>

          <button 
            className={`btn-inject ${injectStatus.toLowerCase()}`}
            onClick={handleInject}
            disabled={injectStatus !== 'IDLE'}
          >
            {injectStatus === 'IDLE' && 'INJECT'}
            {injectStatus === 'PROCESSING' && 'PROCESSING...'}
            {injectStatus === 'SUCCESS' && 'INSTALLED'}
          </button>

          {injectStatus !== 'IDLE' && (
            <div className={`status-line ${consoleLog.type}`}>
              {consoleLog.type === 'neutral' && <span className="loader-icon">⟳ </span>}
              {consoleLog.text}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;