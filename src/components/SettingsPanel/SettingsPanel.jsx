import { useState } from 'react';
import './SettingsPanel.css';

const SettingsPanel = () => {
  // Состояние переключателей
  const [toggles, setToggles] = useState({
    wallhack: false,
    aimbot: false,
    skinchanger: false
  });

  // Функция переключения
  const handleToggle = (key) => {
    setToggles(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Данные для рендеринга (чтобы не дублировать код)
  const features = [
    { key: 'wallhack', label: 'WALLHACK [ESP]' },
    { key: 'aimbot', label: 'AIMBOT [RAGE]' },
    { key: 'skinchanger', label: 'SKINCHANGER' }
  ];

  return (
    <div className="settings-container">
      {features.map((feature) => {
        const isActive = toggles[feature.key];

        return (
          <div 
            key={feature.key}
            className={`setting-row ${isActive ? 'active' : ''}`}
            onClick={() => handleToggle(feature.key)}
          >
            <span className="setting-label">{feature.label}</span>
            
            {/* Визуальный тумблер */}
            <div className={`toggle-switch ${isActive ? 'on' : ''}`}>
              <div className="toggle-circle"></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SettingsPanel;