'use client';

import { useState } from 'react';

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');
  const handleSubmit = (event) => {
    event.preventDefault();
    if (disabled || !value.trim()) return;
    onSend(value.trim());
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="chat-input-form">
      <input type="text" value={value} onChange={(event) => setValue(event.target.value)} placeholder="Écris ta question…" aria-label="Votre question" disabled={disabled} autoComplete="off" />
      <button type="submit" disabled={!value.trim() || disabled} aria-label="Envoyer la question">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3.5 22 12 3 20.5l1-7L16 12 4 10.5Z"/></svg>
      </button>
    </form>
  );
}
