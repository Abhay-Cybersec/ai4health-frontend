import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Chatbot from './components/Chatbot';
import History from './components/History';
import Settings from './components/Settings';
import './styles/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch(activeTab) {
      case 'home':
        return <Home />;
      case 'chatbot':
        return <Chatbot />;
      case 'history':
        return <History />;
      case 'settings':
        return <Settings />;
      default:
        return <Home />;
    }
  };

  return (
    <Router>
      <div className="app">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="app-content">
          {renderContent()}
        </main>
      </div>
    </Router>
  );
}

export default App;
