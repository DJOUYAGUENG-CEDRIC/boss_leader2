'use client';

import { useState } from 'react';
import { PLATFORMS, PROMO_CODE, WHATSAPP_URL, TELEGRAM_URL } from '@/lib/config';

export default function PlatformsCard() {
  const [expanded, setExpanded] = useState(true);
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopyStatus('Copié !');
    } catch {
      setCopyStatus(`Code à copier : ${PROMO_CODE}`);
    }
  };

  return (
    <section className="platforms-panel" aria-label="Plateformes et code promo">
      <div className="platforms-heading">
        <h2>Plateformes &amp; code promo</h2>
        <button onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="platforms-content">{expanded ? 'Réduire' : 'Afficher'}</button>
      </div>
      {expanded && <div id="platforms-content">
        <div className="platforms-list">
          {PLATFORMS.map((platform, index) => (
            <a key={platform.name} href={platform.url} target="_blank" rel="noopener noreferrer" className="platform-link">
              <span className={`platform-mark platform-mark-${index}`} aria-hidden="true">{['1X', 'M', 'W'][index]}</span>
              {platform.name}
            </a>
          ))}
        </div>
        <div className="promo-actions">
          <button className="promo-code" onClick={handleCopy} aria-label={`Copier le code promo ${PROMO_CODE}`}>
            {copyStatus === 'Copié !' ? copyStatus : PROMO_CODE}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
          </button>
          <a className="whatsapp-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m3 21 1.5-5A9 9 0 1 1 8 20Z"/><path d="M8 7c-2 3 3 8 6 8l2-2-3-1-1 1-2-2 1-1-1-3Z"/></svg>
            Ma chaîne WhatsApp
          </a>
        </div>
        <span className="sr-only" role="status">{copyStatus}</span>
        <a className="telegram-button" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m21 3-4 18-6-5-3 3 1-6L18 6 6 12l-4-2Z"/></svg>
          Mon canal Telegram
        </a>
      </div>}
    </section>
  );
}
