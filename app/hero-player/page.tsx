"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const clips = [
  {
    title: "Care that feels personal",
    src: "https://www.dropbox.com/scl/fi/nnemdq150ykzh4hb3nnvh/Caregiver_assisting_older_adult_99e42566.mp4?rlkey=4rerjmm0qgmkuy1hk81od9346&raw=1",
    type: "video/mp4",
  },
  {
    title: "Compassionate care, every day",
    src: "https://www.dropbox.com/scl/fi/uxoli4533pe18sn3bv612/Caregiver_greeting_older_adult_a-_cd54bdcf.mp4?rlkey=f9iblmh473yf3c44qttqnra4e&raw=1",
    type: "video/mp4",
  },
  {
    title: "People who make a difference",
    src: "https://www.dropbox.com/scl/fi/jlw832zbwq6u4ehmjbadd/copy_CAE6165B-B028-440B-9C48-C4BACF92E785.mov?rlkey=8pbxgym4y52v2fohjm2lgi94l&raw=1",
    type: "video/quicktime",
  },
  {
    title: "A dependable team",
    src: "https://www.dropbox.com/scl/fi/80rc42y8u86b5qa8lqdqm/Corporate_commercial_opening_dis-_b1fe592f.mp4?rlkey=ie34du6nu7iwowvfb58p1pa6c&raw=1",
    type: "video/mp4",
  },
  {
    title: "Healthcare recruitment and staffing",
    src: "https://www.dropbox.com/scl/fi/c5zm9mqj65q2indceca3u/Corporate_recruitment_and_staffi-_7e62e1da.mp4?rlkey=5sl9m7uozn7ygl0fkln92x4mc&raw=1",
    type: "video/mp4",
  },
  {
    title: "Building strong care teams",
    src: "https://www.dropbox.com/scl/fi/4dshg5rpyeexlfln2th9m/Creating_corporate_hiring_advert-_7af39fcf.mp4?rlkey=bdx9xo8twwwa69k54q8mkrooy&raw=1",
    type: "video/mp4",
  },
  {
    title: "Logistics and haulage",
    src: "https://www.dropbox.com/scl/fi/mqa5mz7r1q7tixoh2407w/Logistics_and_haulage_commercial-_55b54f16.mp4?rlkey=10zr4cb56wfvn5xsrf4k1eb1i&raw=1",
    type: "video/mp4",
  },
];

const logoSrc =
  "https://www.dropbox.com/scl/fi/lo9nib2aepxgo9rowazcz/IMG_3077.jpeg?rlkey=sguvwx09f8mo0qovetqu88wz2&raw=1";

export default function HeroPlayerPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const syncPlayback = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = 0.33;
    video.muted = !soundOn;
    if (inView && !paused) {
      try {
        await video.play();
      } catch {
        // Autoplay may be deferred by the browser until the visitor interacts.
      }
    } else {
      video.pause();
    }
  }, [inView, paused, soundOn]);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.25),
      { threshold: [0, 0.25, 0.5] },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    void syncPlayback();
  }, [syncPlayback, activeIndex]);

  const enableSound = async () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !soundOn;
    setSoundOn(next);
    video.volume = 0.33;
    video.muted = !next;
    if (next && inView) {
      try {
        await video.play();
      } catch {
        setSoundOn(false);
        video.muted = true;
      }
    }
  };

  const nextClip = () => setActiveIndex((current) => (current + 1) % clips.length);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (paused) {
      setPaused(false);
      try {
        await video.play();
      } catch {
        // The visitor can use the native retry affordance if playback is blocked.
      }
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <main className="player-page">
      <section ref={sectionRef} className="player-frame" aria-label="Victoria Adma Tender Care video showcase">
        <div className="player-backdrop" aria-hidden="true">
          <div className="backdrop-glow" />
          <img src={logoSrc} alt="" />
          <span>VICTORIA ADMA</span>
        </div>
        <video
          key={clips[activeIndex].src}
          ref={videoRef}
          className={videoReady ? "player-video is-ready" : "player-video"}
          autoPlay
          muted={!soundOn}
          playsInline
          preload="auto"
          onLoadStart={() => setVideoReady(false)}
          onCanPlay={() => setVideoReady(true)}
          onEnded={nextClip}
          onError={nextClip}
          aria-label={clips[activeIndex].title}
        >
          <source src={clips[activeIndex].src} type={clips[activeIndex].type} />
        </video>
        <div className="player-vignette" />
        <div className="player-brand">
          <img className="brand-logo" src={logoSrc} alt="Victoria Adma Tender Care LLC official logo" />
          <span>VICTORIA ADMA <b>TENDER CARE LLC</b></span>
        </div>
        <div className="player-bottom">
          <div className="player-copy">
            <span className="player-kicker">HOME CARE · HEALTHCARE STAFFING · NEW JERSEY</span>
            <h1>{clips[activeIndex].title}</h1>
            <p>Compassionate care. Dependable people. Support you can rely on.</p>
          </div>
          <div className="player-controls" aria-label="Video controls">
            <button type="button" onClick={togglePlayback} aria-label={paused ? "Play video" : "Pause video"}>
              {paused ? "▶" : "Ⅱ"}
            </button>
            <button type="button" className="sound-button" onClick={enableSound} aria-pressed={soundOn}>
              {soundOn ? "Sound on · 33%" : "Tap for sound · 33%"}
            </button>
          </div>
        </div>
        <div className="player-progress" aria-label={`Clip ${activeIndex + 1} of ${clips.length}`}>
          {clips.map((clip, index) => (
            <span key={clip.src} className={index === activeIndex ? "progress-segment active" : "progress-segment"} />
          ))}
        </div>
      </section>
      <style jsx>{`
        :global(html), :global(body) { margin: 0; background: #111; }
        .player-page { width: 100%; min-height: 100svh; background: #111; color: #fff; font-family: Arial, Helvetica, sans-serif; }
        .player-frame { position: relative; width: 100%; height: 100svh; min-height: 420px; overflow: hidden; background: #10241e; isolation: isolate; }
        .player-backdrop { position: absolute; inset: 0; z-index: 0; display: grid; place-items: center; overflow: hidden; background: radial-gradient(ellipse at 50% 42%, rgba(177,146,91,.22) 0%, transparent 42%), linear-gradient(135deg, #0b1c17 0%, #18372d 48%, #0b1915 100%); }
        .player-backdrop::before, .player-backdrop::after { content: ""; position: absolute; width: 62vw; height: 62vw; max-width: 760px; max-height: 760px; border: 1px solid rgba(226,203,157,.16); border-radius: 50%; }
        .player-backdrop::after { width: 82vw; height: 82vw; max-width: 980px; max-height: 980px; border-color: rgba(226,203,157,.08); }
        .backdrop-glow { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(4,14,10,.18), rgba(4,14,10,.42)); }
        .player-backdrop img { width: clamp(150px, 24vw, 290px); max-height: 220px; object-fit: contain; opacity: .13; filter: grayscale(1) brightness(1.7); }
        .player-backdrop span { position: absolute; bottom: 25%; color: rgba(235,220,190,.18); font-family: Georgia, serif; font-size: clamp(17px, 3vw, 32px); letter-spacing: .3em; }
        .player-video { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; object-fit: cover; background: transparent; opacity: 0; transition: opacity .55s ease; }
        .player-video.is-ready { opacity: 1; }
        .player-vignette { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(180deg, rgba(8,20,17,.38) 0%, transparent 34%, rgba(8,20,17,.76) 100%), linear-gradient(90deg, rgba(8,20,17,.25), transparent 75%); }
        .player-brand { position: absolute; z-index: 2; top: clamp(18px, 4vw, 42px); left: clamp(18px, 5vw, 56px); display: flex; align-items: center; gap: 11px; color: #fff; font-size: 11px; letter-spacing: .16em; font-weight: 700; }
        .brand-logo { display: block; width: 54px; height: 49px; object-fit: contain; border-radius: 6px; background: #fff; padding: 3px; box-sizing: border-box; }
        .player-brand b { display: block; margin-top: 4px; font-size: 9px; letter-spacing: .22em; font-weight: 500; }
        .player-bottom { position: absolute; z-index: 2; left: clamp(18px, 5vw, 56px); right: clamp(18px, 5vw, 56px); bottom: clamp(40px, 8vh, 78px); display: flex; align-items: end; justify-content: space-between; gap: 24px; }
        .player-copy { max-width: 690px; }
        .player-kicker { color: #e4d6b9; font-size: 10px; font-weight: 700; letter-spacing: .18em; }
        h1 { margin: 13px 0 10px; max-width: 680px; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(30px, 5vw, 66px); line-height: 1.02; font-weight: 400; letter-spacing: -.035em; }
        .player-copy p { margin: 0; max-width: 480px; color: rgba(255,255,255,.86); font-size: clamp(13px, 1.5vw, 16px); line-height: 1.6; }
        .player-controls { display: flex; align-items: center; gap: 9px; flex-shrink: 0; }
        button { min-height: 43px; border: 1px solid rgba(255,255,255,.75); border-radius: 99px; padding: 0 16px; background: rgba(16,28,24,.45); color: #fff; font-size: 12px; cursor: pointer; backdrop-filter: blur(8px); }
        button:focus-visible { outline: 2px solid #e4d6b9; outline-offset: 3px; }
        .sound-button { border-color: #e4d6b9; background: #e4d6b9; color: #17241f; font-weight: 700; }
        .player-progress { position: absolute; z-index: 3; left: clamp(18px, 5vw, 56px); right: clamp(18px, 5vw, 56px); bottom: 19px; display: flex; gap: 5px; }
        .progress-segment { height: 3px; flex: 1; border-radius: 9px; background: rgba(255,255,255,.4); }
        .progress-segment.active { background: #e4d6b9; }
        @media (max-width: 640px) {
          .player-frame { min-height: 360px; }
          .player-bottom { display: block; bottom: 42px; }
          .player-controls { margin-top: 18px; }
          .player-progress { bottom: 15px; }
          .player-brand { font-size: 9px; }
          .player-brand b { font-size: 8px; }
          .brand-logo { width: 46px; height: 42px; }
        }
      `}</style>
    </main>
  );
}
