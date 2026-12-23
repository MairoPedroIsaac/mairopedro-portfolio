'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Tawk_API?: any;
    Tawk_LoadStart?: Date;
  }
}

const TAWK_SRC = 'https://embed.tawk.to/6953964a3851d2197da8f8ee/1jdn86527';
const STARTED = 'chat-started';

/**
 * The chat bubble. Tawk.to is only loaded when someone clicks it, so its
 * greeting can never pop up by itself. When the chat is closed, Tawk's own
 * bubble and greeting are hidden and this one comes back.
 *
 * If a visitor has already started a chat, Tawk loads quietly on the next pages
 * so replies still arrive. A red dot shows when there is a new one.
 */
export default function TawkToScript() {
  const [status, setStatus] = useState<'closed' | 'loading' | 'open'>('closed');
  const [unread, setUnread] = useState(false);
  const requested = useRef(false);
  const ready = useRef(false);
  const wantOpen = useRef(false);

  const load = useCallback(() => {
    if (requested.current) return;
    requested.current = true;

    const api = (window.Tawk_API = window.Tawk_API || {});
    window.Tawk_LoadStart = new Date();

    const show = () => {
      wantOpen.current = false;
      setUnread(false);
      setStatus('open');
    };
    api.onLoad = () => {
      ready.current = true;
      if (wantOpen.current) api.maximize?.();
      else api.hideWidget?.();
    };
    api.onChatMaximized = show;
    api.onChatMinimized = () => {
      if (wantOpen.current) return;
      api.hideWidget?.();
      setStatus('closed');
    };
    api.onChatStarted = () => {
      try {
        sessionStorage.setItem(STARTED, '1');
      } catch {}
    };
    api.onChatMessageAgent = () => {
      setStatus((now) => {
        if (now !== 'open') setUnread(true);
        return now;
      });
    };

    const script = document.createElement('script');
    script.async = true;
    script.src = TAWK_SRC;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    script.onerror = () => {
      // Blocked or offline: send them to the contact page instead of doing nothing.
      requested.current = false;
      script.remove();
      setStatus('closed');
      if (wantOpen.current) window.location.href = '/contact';
    };
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STARTED)) load();
    } catch {}
  }, [load]);

  const open = () => {
    wantOpen.current = true;
    if (ready.current) {
      window.Tawk_API?.showWidget?.();
      window.Tawk_API?.maximize?.();
    } else {
      setStatus('loading');
      load();
    }
  };

  if (status === 'open') return null;

  return (
    <button
      type="button"
      onClick={open}
      aria-label={unread ? 'Open chat, new message' : 'Open chat'}
      aria-busy={status === 'loading'}
      className="fixed bottom-3 right-3 md:bottom-5 md:right-5 z-40 flex h-11 w-11 md:h-14 md:w-14 items-center justify-center !rounded-full bg-[#5E5E5E] text-[#fff] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-105"
    >
      <MessageCircle className={`h-5 w-5 md:h-6 md:w-6 ${status === 'loading' ? 'animate-pulse' : ''}`} aria-hidden />
      {unread && <span className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-[#d92020]" aria-hidden />}
    </button>
  );
}
