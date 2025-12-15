import { useState } from 'react';
import './InjectButton.css';

const InjectButton = () => {
  const [status, setStatus] = useState('IDLE');

  const handleInject = () => {
    setStatus('SEARCHING');
    
    // Эмуляция процесса
    setTimeout(() => {
      setStatus('INJECTING');
      setTimeout(() => {
        setStatus('DONE');
        triggerFakeDownload();
      }, 2000);
    }, 2000);
  };

  const triggerFakeDownload = () => {
    const element = document.createElement("a");
    const file = new Blob(["Simulated Virus Payload"], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "cheat_loader.exe.txt";
    document.body.appendChild(element);
    element.click();
  };

  const getButtonText = () => {
     if (status === 'IDLE') return 'INJECT MODULES';
     if (status === 'DONE') return 'SUCCESS';
     return 'PROCESSING...';
  };

  return (
    <div className="inject-wrapper">
      <button 
        className={`btn-main ${status === 'DONE' ? 'btn-success' : ''}`}
        onClick={handleInject} 
        disabled={status !== 'IDLE'}
      >
        {getButtonText()}
      </button>
      
      <div className={`status-log ${status === 'DONE' ? 'success' : ''}`}>
        {status === 'SEARCHING' && '> Searching for game process...'}
        {status === 'INJECTING' && '> Injecting .dll libraries...'}
        {status === 'DONE' && '> Injection Successful! Starting download...'}
      </div>
    </div>
  );
};

export default InjectButton;