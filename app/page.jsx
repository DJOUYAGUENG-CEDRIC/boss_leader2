'use client';

import { useState, useRef, useEffect } from 'react';
import Header from '@/components/Header';
import ChatBubble from '@/components/ChatBubble';
import AudioMessage from '@/components/AudioMessage';
import PlatformsCard from '@/components/PlatformsCard';
import ChatInput from '@/components/ChatInput';
import { WELCOME_MESSAGE, AUDIO_URL } from '@/lib/config';
import { sendMessage } from '@/services/chatApi';

function getSessionId() {
  const key = 'bt2_session_id';
  let id = sessionStorage.getItem(key);
  if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(key, id); }
  return id;
}

export default function Page() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([
    { role: 'assistant', content: WELCOME_MESSAGE },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const bottomRef = useRef(null);
  const sessionIdRef = useRef(null);

  useEffect(() => {
    sessionIdRef.current = getSessionId();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (text) => {
    if (isLoading) return;
    const currentHistory = history;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text },
    ]);
    setIsLoading(true);

    try {
      const reply = await sendMessage(text, currentHistory.slice(-20), sessionIdRef.current);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: 'assistant', text: reply },
      ]);
      setHistory((prev) => [
        ...prev,
        { role: 'user', content: text },
        { role: 'assistant', content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'assistant',
          text: "Désolé, je n'ai pas pu répondre. Réessaie dans un instant.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`chat-shell${darkMode ? ' theme-dark' : ''}`}>
      <Header darkMode={darkMode} onToggleTheme={() => setDarkMode((value) => !value)} />

      <main className="chat-messages">
        <ChatBubble sender="assistant" text={WELCOME_MESSAGE} />
        {AUDIO_URL && <AudioMessage src={AUDIO_URL} />}

        {messages.length === 0 && (
          <div className="quick-questions" aria-label="Questions suggérées">
            {['Comment avoir les failles et gagner au jeu Deux dés ?', "Comment s’inscrire ?"].map((question) => (
              <button key={question} onClick={() => handleSend(question)} disabled={isLoading}>
                {question}<span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        )}

        {messages.map((msg) => (
          <ChatBubble key={msg.id} sender={msg.sender} text={msg.text} />
        ))}

        {isLoading && (
          <ChatBubble sender="assistant">
            <span className="flex gap-1 items-center py-0.5">
              <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:0ms]" style={{ background: '#ddd6fe' }} />
              <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:150ms]" style={{ background: '#ddd6fe' }} />
              <span className="w-2 h-2 rounded-full animate-bounce [animation-delay:300ms]" style={{ background: '#ddd6fe' }} />
            </span>
          </ChatBubble>
        )}

        <div ref={bottomRef} />
      </main>

      <div className="chat-composer">
        <PlatformsCard />
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}
