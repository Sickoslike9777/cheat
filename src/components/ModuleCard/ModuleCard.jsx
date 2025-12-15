import { useState } from 'react';
import './ModuleCard.css';

const ModuleCard = ({ data, index }) => {
  const [enabled, setEnabled] = useState(false);

  return (
    <div 
      className={`module-card ${enabled ? 'active' : ''}`}
      // Задержка анимации зависит от индекса (0.1с, 0.2с, 0.3с...)
      style={{ animationDelay: `${index * 100}ms` }} 
    >
      <div>
        <div className="module-type">//{data.type}</div>
        <h3 className="module-title">{data.title}</h3>
        <p className="module-desc">{data.desc}</p>
      </div>

      <div className="cyber-switch-container">
        <span className="status-text">{enabled ? 'ONLINE' : 'OFFLINE'}</span>
        <label className="switch">
          <input 
            type="checkbox" 
            checked={enabled} 
            onChange={() => setEnabled(!enabled)} 
          />
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
};

export default ModuleCard;