"use client";
import { Children, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/** Asiakaskertomusten karuselli. Kortit tulevat valmiina palvelimelta, tämä hoitaa vain selauksen. */
const TestimonialsCarousel = ({ children }: { children: ReactNode }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  const scrollBy = (direction: 'left' | 'right') => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(track.clientWidth, 400);
    track.scrollTo({ left: track.scrollLeft + (direction === 'left' ? -step : step), behavior: 'smooth' });
  };

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    const trackRect = track.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const delta = (cardRect.left + cardRect.width / 2) - (trackRect.left + trackRect.width / 2);
    track.scrollTo({ left: track.scrollLeft + delta, behavior: 'smooth' });
  };

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    let closest = 0;
    let closestDistance = Infinity;
    Array.from(track.children).forEach((child, index) => {
      const r = (child as HTMLElement).getBoundingClientRect();
      const distance = Math.abs(r.left + r.width / 2 - centerX);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    setActive(closest);
  };

  return (
    <>
      <div className="testimonials-wrapper" style={{ marginBottom: '1.5rem' }}>
        <button className="carousel-btn left" onClick={() => scrollBy('left')} aria-label="Edellinen">
          <ChevronLeft size={24} />
        </button>
        <div className="testimonials-track" ref={trackRef} onScroll={onScroll}>
          {children}
        </div>
        <button className="carousel-btn right" onClick={() => scrollBy('right')} aria-label="Seuraava">
          <ChevronRight size={24} />
        </button>
      </div>
      <div className="testimonials-dots" role="tablist" aria-label="Suosittelut" style={{ marginBottom: '3.5rem' }}>
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={`Näytä suosittelu ${index + 1}`}
            className={`testimonial-dot${index === active ? ' active' : ''}`}
            onClick={() => scrollToCard(index)}
          />
        ))}
      </div>
    </>
  );
};

export default TestimonialsCarousel;
