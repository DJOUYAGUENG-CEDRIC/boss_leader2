'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PROFILE_IMAGE, ASSISTANT_NAME } from '@/lib/config';

export default function Header({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="chat-header">
      <div className="profile-avatar">
        <img src={PROFILE_IMAGE} alt="Deux dés" width="48" height="48" />
        <span className="online-dot" />
      </div>
      <div className="profile-info">
        <h1>{ASSISTANT_NAME} <span aria-hidden="true">🎲</span></h1>
        <p><span /> En ligne</p>
      </div>
      <button className="header-button" onClick={onToggleTheme} aria-label={darkMode ? 'Activer le thème clair' : 'Activer le thème sombre'} aria-pressed={darkMode}>
        {darkMode ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14Z"/></svg>
        )}
      </button>
      <button className="header-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="header-menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{menuOpen ? <path d="m6 6 12 12M6 18 18 6"/> : <path d="M4 6h16M4 12h16M4 18h16"/>}</svg>
      </button>
      {menuOpen && <>
        <button className="menu-backdrop" aria-label="Fermer le menu" onClick={() => setMenuOpen(false)} />
        <nav id="header-menu" className="header-menu" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false); }}>
          <Link href="/admin" onClick={() => setMenuOpen(false)}>Connexion administrateur <span aria-hidden="true">↗</span></Link>
        </nav>
      </>}
    </header>
  );
}
