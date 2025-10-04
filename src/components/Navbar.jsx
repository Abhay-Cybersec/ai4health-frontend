import React from 'react';
import { useTranslation } from 'react-i18next';
import { Home, MessageSquare, Clock, Settings } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar({ activeTab, setActiveTab }) {
  const { t } = useTranslation();

  const navItems = [
    { id: 'home', icon: Home, label: t('nav.home') },
    { id: 'chatbot', icon: MessageSquare, label: t('nav.chatbot') },
    { id: 'history', icon: Clock, label: t('nav.history') },
    { id: 'settings', icon: Settings, label: t('nav.settings') }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon">❤</span>
          <span className="brand-text">AI4Health</span>
        </div>
        <div className="navbar-menu">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
