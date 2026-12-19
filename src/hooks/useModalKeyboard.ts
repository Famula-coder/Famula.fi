"use client";
import { useEffect, useRef } from 'react';

/**
 * Näppäimistön käyttäjälle avoimessa ikkunassa: Esc sulkee, kohdistus siirtyy palautettuun
 * elementtiin (yleensä sulkemispainike) avattaessa ja palaa avaajaan suljettaessa.
 * Komponentin, joka käyttää tätä, pitää olla näkyvissä vain ikkunan ollessa auki.
 */
export function useModalKeyboard<T extends HTMLElement>(onClose: () => void) {
  const focusRef = useRef<T>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    focusRef.current?.focus();
    return () => opener?.focus();
  }, []);

  return focusRef;
}
