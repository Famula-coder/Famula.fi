"use client";
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Pystyvideo (YouTube Shorts) koko näytön päällä. Ladataan vasta, kun kävijä avaa sen.
 * Piirretään portaalilla suoraan <body>:yn: palvelukortin hover-transform muuten tekisi
 * position: fixed -ikkunasta kortin kokoisen, ja ikkuna välkkyisi hiiren liikkuessa.
 */
const VideoModal = ({ videoId, onClose }: { videoId: string; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video"
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Sulje video"
        style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '10px' }}
      >
        <X size={32} />
      </button>
      <div
        onClick={(event) => event.stopPropagation()}
        style={{ width: '100%', maxWidth: '400px', aspectRatio: '9/16', background: 'black', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
      >
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title="Famulan video"
          style={{ border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>,
    document.body
  );
};

export default VideoModal;
