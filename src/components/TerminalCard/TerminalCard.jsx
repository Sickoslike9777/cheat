import './TerminalCard.css';

const TerminalCard = ({ item, onClick }) => {
  return (
    <div className="terminal-card" onClick={() => onClick(item)}>
      <div className="card-header">
        <span className="card-id">ID: 00{item.id}</span>
        <span className="card-cat">{item.category}</span>
      </div>
      
      <h3 className="card-title">{item.title}</h3>
      
      <div style={{fontSize: '0.8rem', color: '#666'}}>
        STATUS: <span style={{color: '#fff'}}>AVAILABLE</span>
      </div>

      <div className="corner-decor"></div>
    </div>
  );
};

export default TerminalCard;