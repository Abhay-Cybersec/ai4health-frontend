import React from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle, TrendingUp, Clock } from 'lucide-react';

function DiagnosisResult({ data }) {
  const { t } = useTranslation();

  const getRiskColor = (score) => {
    if (score >= 7) return '#DC143C';
    if (score >= 4) return '#FFA500';
    return '#32CD32';
  };

  const getSuggestionIcon = () => {
    if (data.riskScore >= 7) return '🚨';
    if (data.riskScore >= 4) return '⚠️';
    return '✓';
  };

  return (
    <div className="diagnosis-result">
      <div className="result-header">
        <h3>{t('diagnosis.title')}</h3>
        <div className="risk-badge" style={{ background: getRiskColor(data.riskScore) }}>
          {t('diagnosis.risk')}: {data.riskScore}/10
        </div>
      </div>

      <div className="diagnosis-list">
        {data.diagnosis.map((item, idx) => (
          <div key={idx} className="diagnosis-item">
            <div className="diagnosis-rank">#{idx + 1}</div>
            <div className="diagnosis-info">
              <h4>{item.condition}</h4>
              <div className="diagnosis-meta">
                <TrendingUp size={14} />
                <span>{item.confidence}%</span>
              </div>
            </div>
            <div className="confidence-bar">
              <div 
                className="confidence-fill" 
                style={{ width: `${item.confidence}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="suggestion-box">
        <div className="suggestion-icon">{getSuggestionIcon()}</div>
        <div>
          <h4>{t('diagnosis.recommendation')}</h4>
          <p>{data.suggestion}</p>
        </div>
      </div>
    </div>
  );
}

export default DiagnosisResult;
