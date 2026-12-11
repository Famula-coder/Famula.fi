"use client";
import { useState } from 'react';
import { Play } from 'lucide-react';
import VideoModal from './VideoModal';

const ServiceVideoButton = ({ videoId, title }: { videoId: string; title: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="service-video-btn" onClick={() => setOpen(true)} aria-label={`Katso video: ${title}`}>
        <span style={{ background: 'white', width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', color: 'var(--color-primary)' }}>
          <Play size={20} style={{ marginLeft: '4px' }} />
        </span>
      </button>
      {open && <VideoModal videoId={videoId} onClose={() => setOpen(false)} />}
    </>
  );
};

export default ServiceVideoButton;
