import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Thermometer, Droplet, Activity, Brain, Heart } from 'lucide-react';
import '../styles/Home.css';

function Home() {
  const { t } = useTranslation();

  const commonConditions = [
    { icon: Thermometer, title: t('conditions.fever.title'), treatment: t('conditions.fever.treatment'), severity: 'moderate' },
    { icon: Droplet, title: t('conditions.cold.title'), treatment: t('conditions.cold.treatment'), severity: 'low' },
    { icon: Activity, title: t('conditions.headache.title'), treatment: t('conditions.headache.treatment'), severity: 'low' },
    { icon: Brain, title: t('conditions.stomachache.title'), treatment: t('conditions.stomachache.treatment'), severity: 'moderate' },
    { icon: Heart, title: t('conditions.chestpain.title'), treatment: t('conditions.chestpain.treatment'), severity: 'high' }
  ];

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">{t('home.title')}</h1>
        <p className="hero-subtitle">{t('home.subtitle')}</p>
      </section>

      <section className="about">
        <h2>{t('home.about.title')}</h2>
        <p className="about-text">{t('home.about.description')}</p>
        <div className="disclaimer">
          <AlertTriangle size={20} />
          <p>{t('home.disclaimer')}</p>
        </div>
      </section>

      <section className="conditions">
        <h2>{t('home.conditions.title')}</h2>
        <div className="conditions-grid">
          {commonConditions.map((condition, index) => (
            <div key={index} className={`condition-card ${condition.severity}`}>
              <div className="condition-icon">
                <condition.icon size={32} />
              </div>
              <h3>{condition.title}</h3>
              <p>{condition.treatment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
