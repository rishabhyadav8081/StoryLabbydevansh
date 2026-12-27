import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Instagram, Pause, Play } from 'lucide-react';
import { services } from './services.js';
import './StudioSections.css';

const universes = [
  {
    name: 'StoryLab',
    category: 'Live Action',
    description: 'Real crews, cameras and sets. From the first shot to the final edit.',
    profile: 'storylabbyddevansh',
    reel: 'DTpvBsBE-OA',
    video: 'live-action',
  },
  {
    name: 'StoryLab.AI',
    category: 'Agile AI Advertising',
    description: 'AI ads, reels and films built for the feed.',
    profile: 'storylabbydevansh.ai',
    reel: 'DffGucaBGax',
    video: 'ai',
  },
  {
    name: 'StoryLab Black',
    category: 'Premium AI Advertising',
    description: 'Art-directed cinematic campaigns for brands where every detail matters.',
    profile: 'storylabbydevansh.black',
    reel: 'Dfzy0XAoqaw',
    video: 'black',
  },
];

export function MonthlyViews() {
  return (
    <section className="studio-views" aria-labelledby="studio-views-title">
      <div className="studio-views-inner">
        <div className="studio-views-stat">
          <p className="eyebrow">The internet’s watching.</p>
          <h2 id="studio-views-title"><strong>15M+</strong> Monthly views</h2>
        </div>
        <div className="studio-views-copy">
          <p className="serif">“Apparently, the internet likes our kind of chaos.”</p>
          <small>Self-reported monthly views across StoryLab social content. Figures are unaudited and campaign results may vary.</small>
        </div>
      </div>
    </section>
  );
}

function UniverseCard({ universe }) {
  const { name, category, description, profile, reel, video } = universe;
  const mediaPath = `${import.meta.env.BASE_URL}media/universes/${video}`;
  const playerRef = useRef(null);
  const [playPreference, setPlayPreference] = useState(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = playerRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function syncPlayback() {
      if (visible && (playPreference ?? !motion.matches)) {
        player.play().catch(() => {});
      } else {
        player.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      syncPlayback();
    }, { threshold: 0.25 });
    observer.observe(player);
    motion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', syncPlayback);
    };
  }, [playPreference]);

  function togglePlayback() {
    const player = playerRef.current;
    const shouldPlay = player.paused;
    setPlayPreference(shouldPlay);
    if (shouldPlay) {
      player.play().catch(() => {});
    } else {
      player.pause();
    }
  }

  return (
    <article className="studio-universe">
      <div className="studio-universe-media">
        {video === 'black' && (
          <img className="studio-universe-backdrop" src={`${mediaPath}.jpg`} alt="" loading="lazy"/>
        )}
        <video
          ref={playerRef}
          src={`${mediaPath}.mp4`}
          poster={`${mediaPath}.jpg`}
          muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button className="studio-universe-play" type="button" onClick={togglePlayback} aria-label={`${playing ? 'Pause' : 'Play'} ${name} background reel`}>
          {playing ? <Pause size={18} aria-hidden="true"/> : <Play size={18} aria-hidden="true"/>}
        </button>
      </div>
      <div className="studio-universe-copy">
        <span className="eyebrow">{category}</span>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="studio-universe-actions">
          <a className="studio-universe-reel-link" href={`https://www.instagram.com/reel/${reel}/`} target="_blank" rel="noreferrer" aria-label={`Watch the ${name} reel on Instagram (opens in a new tab)`}>
            Watch reel <ArrowUpRight size={15} aria-hidden="true"/>
          </a>
          <a className="studio-universe-link" href={`https://www.instagram.com/${profile}/`} target="_blank" rel="noreferrer" aria-label={`Visit ${name} on Instagram (opens in a new tab)`}>
            <Instagram size={17} aria-hidden="true"/> Visit Instagram <ArrowUpRight size={15} aria-hidden="true"/>
          </a>
        </div>
      </div>
    </article>
  );
}

export function StoryLabUniverses() {
  return (
    <section className="studio-universes section-pad" aria-labelledby="studio-universes-title">
      <h2 id="studio-universes-title">Pick your <em className="serif">universe.</em></h2>
      <p className="studio-universes-intro">One studio. Three ways to tell your story.</p>
      <div className="studio-universe-grid">
        {universes.map(universe => <UniverseCard key={universe.profile} universe={universe}/>)}
      </div>
    </section>
  );
}

export function StudioServices({ onEnquire }) {
  return (
    <section className="studio-services section-pad" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Yeah, we do <em className="serif">that too.</em></h2>
      <ul className="studio-service-list">
        {services.map(([name, description, title = name]) => (
          <li key={name}>
            <div><h3>{title}</h3><p>{description}</p></div>
            <a className="text-link" href="#contact" onClick={() => onEnquire(name)} aria-label={`Enquire about ${title}`}>
              Enquire <ArrowUpRight size={16} aria-hidden="true"/>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
