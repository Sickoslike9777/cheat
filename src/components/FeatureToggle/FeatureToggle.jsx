import { useState } from 'react';
import './FeatureToggle.css';

// Принимаем имя функции (Wallhack и т.д.) как пропс
const FeatureToggle = ({ title }) => {
  const [isEnabled, setIsEnabled] = useState(false);

  return (
    <div className="toggle-container">
      <span className="label" style={{ color: isEnabled ? 'var(--accent-on)' : 'white' }}>
        {title}
      </span>
      <div 
        className={`switch ${isEnabled ? 'active' : ''}`} 
        onClick={() => setIsEnabled(!isEnabled)}
      >
        <div className="indicator"></div>
      </div>
    </div>
  );
};

export default FeatureToggle;