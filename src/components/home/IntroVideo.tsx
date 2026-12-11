"use client";
import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

const VIDEO_ID = 'pICF_LhldPU';

/** Esittelyvideo: ensin kevyt kuva, YouTube ladataan vasta painettaessa. */
const IntroVideo = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="video-embed-wrapper" style={{ maxWidth: '700px', margin: '0 auto' }}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0&modestbranding=1&autoplay=1`}
          title="Famula – Kiireetöntä hoivaa kotiin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="intro-video-poster" onClick={() => setPlaying(true)} aria-label="Katso video: Famula – Kiireetöntä hoivaa kotiin">
          <Image
            src="/images/syodaanyhdessa.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 700px"
            style={{ objectFit: 'cover' }}
          />
          <span className="intro-video-play">
            <Play size={32} style={{ marginLeft: '5px' }} fill="white" />
          </span>
        </button>
      )}
    </div>
  );
};

export default IntroVideo;
