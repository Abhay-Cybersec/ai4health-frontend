import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock, Trash2, MessageSquare } from 'lucide-react';
import '../styles/History.css';

function History() {
  const { t } = useTranslation();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
    setHistory(savedHistory);
  }, []);

  const deleteChat = (id) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem('chatHistory', JSON.stringify(updated));
  };

  const clearAll = () => {
    setHistory([]);
    localStorage.removeItem('chatHistory');
  };

  return (
    <div className="history">
      <div className="history-container">
        <div className="history-header">
          <h2>{t('history.title')}</h2>
          {history.length > 0 && (
            <button onClick={clearAll} className="clear-btn">
              <Trash2 size={18} />
              {t('history.clearAll')}
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="empty-history">
            <MessageSquare size={64} />
            <p>{t('history.empty')}</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-content">
                  <div className="history-date">
                    <Clock size={16} />
                    <span>{new Date(item.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="history-message">{item.message}</p>
                  {item.diagnosis && (
                    <div className="history-diagnosis">
                      {item.diagnosis.map((d, idx) => (
                        <span key={idx} className="diagnosis-tag">
                          {d.condition} ({d.confidence}%)
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => deleteChat(item.id)}
                  className="delete-btn"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
