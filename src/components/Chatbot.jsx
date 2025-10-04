import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, Image, Mic, MicOff } from 'lucide-react';
import DiagnosisResult from './DiagnosisResult';
import HospitalMap from './HospitalMap';
import { analyzeSymptomsAPI } from '../utils/api';
import '../styles/Chatbot.css';

function Chatbot() {
  const { t } = useTranslation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [diagnosisData, setDiagnosisData] = useState(null);
  const [severity, setSeverity] = useState(5);
  const [duration, setDuration] = useState('1-2days');
  const fileInputRef = useRef(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    const response = await analyzeSymptomsAPI(input, severity, duration);
    setDiagnosisData(response);

    const botMessage = { 
      type: 'bot', 
      content: response.suggestion,
      diagnosis: response.diagnosis,
      timestamp: new Date() 
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const userMessage = { 
      type: 'user', 
      content: `[Image uploaded: ${file.name}]`,
      image: URL.createObjectURL(file),
      timestamp: new Date() 
    };
    setMessages(prev => [...prev, userMessage]);

    const response = await analyzeSymptomsAPI(file, severity, duration);
    setDiagnosisData(response);

    const botMessage = { 
      type: 'bot', 
      content: response.suggestion,
      diagnosis: response.diagnosis,
      timestamp: new Date() 
    };
    setMessages(prev => [...prev, botMessage]);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      console.log('Starting voice recording...');
    } else {
      console.log('Stopping voice recording...');
    }
  };

  const durationOptions = ['1-2days', '3-5days', '1-2weeks', '1month+', 'chronic'];

  return (
    <div className="chatbot">
      <div className="chatbot-container">
        <div className="chat-section">
          <div className="parameters">
            <div className="parameter-group">
              <label>{t('chatbot.severity')}: {severity}</label>
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={severity}
                onChange={(e) => setSeverity(parseInt(e.target.value))}
                className="slider"
              />
            </div>
            <div className="parameter-group">
              <label>{t('chatbot.duration')}</label>
              <div className="duration-buttons">
                {durationOptions.map(option => (
                  <button
                    key={option}
                    className={`duration-btn ${duration === option ? 'active' : ''}`}
                    onClick={() => setDuration(option)}
                  >
                    {t(`chatbot.durations.${option}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="messages">
            {messages.length === 0 && (
              <div className="empty-state">
                <p>{t('chatbot.emptyState')}</p>
              </div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.type}`}>
                {msg.image && <img src={msg.image} alt="Uploaded" className="message-image" />}
                <p>{msg.content}</p>
              </div>
            ))}
          </div>

          <div className="input-area">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <button 
              className="icon-btn"
              onClick={() => fileInputRef.current.click()}
            >
              <Image size={20} />
            </button>
            <button 
              className={`icon-btn ${isRecording ? 'recording' : ''}`}
              onClick={toggleRecording}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('chatbot.placeholder')}
              className="text-input"
            />
            <button onClick={handleSend} className="send-btn">
              <Send size={20} />
            </button>
          </div>
        </div>

        {diagnosisData && (
          <div className="results-section">
            <DiagnosisResult data={diagnosisData} />
            <HospitalMap />
          </div>
        )}
      </div>
    </div>
  );
}

export default Chatbot;
