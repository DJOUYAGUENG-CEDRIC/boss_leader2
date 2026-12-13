'use client';

import { useRef, useState } from 'react';
import styles from './AudioMessage.module.css';

const SPEEDS = [1, 1.5, 2];
function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, '0')}`;
}

export default function AudioMessage({ src }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [error, setError] = useState('');
  const canSeek = Number.isFinite(duration) && duration > 0;
  const progress = canSeek ? Math.min(100, currentTime / duration * 100) : 0;

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) { audio.pause(); return; }
    setError('');
    try { audio.playbackRate = SPEEDS[speedIndex]; await audio.play(); }
    catch { setError('Lecture impossible. Réessaie ou ouvre le fichier vocal.'); }
  };
  const cycleSpeed = () => {
    const next = (speedIndex + 1) % SPEEDS.length;
    setSpeedIndex(next);
    if (audioRef.current) audioRef.current.playbackRate = SPEEDS[next];
  };

  return (
    <div className={styles.message}>
      <audio ref={audioRef} src={src} preload="metadata"
        onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onDurationChange={(event) => setDuration(event.currentTarget.duration)}
        onError={() => { setIsPlaying(false); setError('Le message vocal ne peut pas être chargé.'); }}
      />
      <div className={styles.label}>Message vocal</div>
      <div className={styles.player}>
        <button type="button" className={styles.play} onClick={togglePlay} aria-label={isPlaying ? 'Mettre le vocal en pause' : 'Écouter le message vocal'}>
          <svg width="25" height="25" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{isPlaying ? <path d="M6 4h4v16H6zm8 0h4v16h-4z"/> : <path d="m8 5 11 7-11 7z"/>}</svg>
        </button>
        <div className={styles.progress}>
          <input type="range" min="0" max="100" step="0.1" value={progress} disabled={!canSeek} aria-label="Position de lecture du vocal"
            aria-valuetext={`${formatTime(currentTime)} sur ${formatTime(duration)}`}
            style={{ background: `linear-gradient(to right, #13865d ${progress}%, #cbded3 ${progress}%)` }}
            onChange={(event) => {
              if (!audioRef.current || !canSeek) return;
              const time = Number(event.target.value) / 100 * duration;
              audioRef.current.currentTime = time;
              setCurrentTime(time);
            }}
          />
          <span className={styles.time}>{formatTime(currentTime)} / {formatTime(duration)}</span>
        </div>
        <button type="button" className={styles.speed} onClick={cycleSpeed} aria-label={`Vitesse du vocal : ${SPEEDS[speedIndex]} fois. Changer la vitesse.`}>
          {SPEEDS[speedIndex].toLocaleString('fr-FR')}×
        </button>
      </div>
      {error && <p className={styles.error} role="alert">{error} <a href={src} target="_blank" rel="noopener noreferrer">Ouvrir le vocal</a></p>}
    </div>
  );
}
