import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Lock, Globe, Bell, LogOut } from 'lucide-react';
import '../styles/Settings.css';

function Settings() {
  const { t, i18n } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notifications, setNotifications] = useState(true);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setEmail('');
    setPassword('');
  };

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="settings">
      <div className="settings-container">
        <h2>{t('settings.title')}</h2>

        {!isLoggedIn ? (
          <div className="login-section">
            <h3>{t('settings.login')}</h3>
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label>
                  <User size={18} />
                  {t('settings.email')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('settings.emailPlaceholder')}
                  required
                />
              </div>
              <div className="form-group">
                <label>
                  <Lock size={18} />
                  {t('settings.password')}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('settings.passwordPlaceholder')}
                  required
                />
              </div>
              <button type="submit" className="login-btn">
                {t('settings.loginButton')}
              </button>
            </form>
          </div>
        ) : (
          <div className="account-section">
            <div className="account-info">
              <User size={48} />
              <div>
                <h3>{email}</h3>
                <p>{t('settings.accountActive')}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <LogOut size={18} />
              {t('settings.logout')}
            </button>
          </div>
        )}

        <div className="settings-section">
          <h3>
            <Globe size={20} />
            {t('settings.language')}
          </h3>
          <div className="language-buttons">
            <button
              className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => changeLanguage('en')}
            >
              English
            </button>
            <button
              className={`lang-btn ${i18n.language === 'hi' ? 'active' : ''}`}
              onClick={() => changeLanguage('hi')}
            >
              हिंदी
            </button>
          </div>
        </div>

        <div className="settings-section">
          <h3>
            <Bell size={20} />
            {t('settings.notifications')}
          </h3>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            <span className="slider-toggle"></span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default Settings;
