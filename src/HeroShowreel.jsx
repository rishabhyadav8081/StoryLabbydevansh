import React, { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export default function HeroShowreel() {
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    const activationEvents = ['click', 'keydown'];
    let active = true;
    let soundRequested = false;

    function removeListeners() {
      activationEvents.forEach(event => window.removeEventListener(event, enableSound, true));
    }

    function enableSound(event) {
      if (!event.isTrusted || !video.muted) return;
      if (navigator.userActivation && !navigator.userActivation.isActive) return;

      soundRequested = true;
      video.muted = false;
      video.play().then(removeListeners, () => {
        if (!active) return;
        soundRequested = false;
        playMuted();
      });
    }

    function playMuted() {
      video.muted = true;
      video.play().catch(() => {});
    }

    activationEvents.forEach(event => window.addEventListener(event, enableSound, true));
    video.play().then(removeListeners, error => {
      if (active && !soundRequested && error.name === 'NotAllowedError') playMuted();
    });

    return () => {
      active = false;
      removeListeners();
    };
  }, []);

  return (
    <section className="hero reference-hero" id="home">
      <video className="hero-video" ref={videoRef} src="/media/storylab-final-showreel.mp4" poster="/media/storylab-hero-poster.jpg" loop playsInline preload="metadata"
        aria-label="StoryLab creative advertising showreel"/>
      <div className="hero-shade"/>
      <div className="reference-title"><h1>Story<span>lab</span><small>by Devansh</small></h1></div>
      <div className="reference-services">
        {['AI Ads', 'AI Music', 'AI Films', 'Social Media Management'].map(name => <a href="#services" key={name}>{name}</a>)}
      </div>
      <div className="reference-controls">
        <a href="#work">Explore our work <ArrowDown size={17} aria-hidden="true"/></a>
      </div>
    </section>
  );
}
