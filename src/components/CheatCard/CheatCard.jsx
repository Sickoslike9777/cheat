import { useState } from 'react';
import './CheatCard.css';

const CheatCard = ({ gameName, feature, bgImage }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div 
      className={`card-wrapper ${isActive ? 'active' : ''}`}
      onClick={() => setIsActive(!isActive)}
    >
      {/* Фоновое изображение */}
      <div className="card-bg" style={{ backgroundImage: `url(${bgImage})` }}></div>
      
      {/* Затемнение снизу */}
      <div className="card-overlay"></div>

      {/* Контент */}
      <div className="card-content">
        <h3 className="game-title">{gameName}</h3>
        <div className="status-badge">
           <span className={`dot ${isActive ? 'on' : 'off'}`}></span>
           {isActive ? feature : 'DISABLED'}
        </div>
      </div>
      
      {/* Линия сканирования (декор) */}
      <div className="scan-line"></div>
    </div>
  );
};

export default CheatCard;