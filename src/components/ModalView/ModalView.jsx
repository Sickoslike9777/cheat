import { useState } from 'react';
import './ModalView.css';

const ModalView = ({ item, onClose }) => {
  const [status, setStatus] = useState('IDLE');

  const handleInject = () => {
    setStatus('PROCESSING');
    setTimeout(() => {
      setStatus('SUCCESS');
    }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="close-btn" onClick={onClose}>×</div>
        
        <h2 className="modal-header">
          {item.title} <span style={{fontSize: '1rem', color: '#555'}}>/ / VER. 4.1</span>
        </h2>

        <p className="modal-desc">
          {item.description}
        </p>

        <div style={{marginBottom: '20px', fontSize: '0.9rem', color: '#888'}}>
          RISK LEVEL: <span style={{color: item.riskLevel === 'DETECTED' ? 'red' : 'yellow'}}>{item.riskLevel}</span>
        </div>

        <button className="btn-inject" onClick={handleInject}>
          {status === 'IDLE' && 'INITIALIZE SEQUENCE'}
          {status === 'PROCESSING' && 'INJECTING CODE...'}
          {status === 'SUCCESS' && 'ACCESS GRANTED'}
        </button>
      </div>
    </div>
  );
};

export default ModalView;