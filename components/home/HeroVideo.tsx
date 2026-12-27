"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Silent background loop. All three cuts mix the same kinds of work (events,
 * equestrian, food, property, sport, crew on set), taken from the studio's own
 * showreel and Instagram; keep it a mix in every shape, not one film. The still behind it paints first; the video is only
 * fetched once the page has loaded, and never for visitors who ask for less
 * motion or less data.
 */
function cutForScreen() {
  if (window.matchMedia("(max-aspect-ratio: 4/5)").matches) return "/videos/hero-tall-v1.mp4";
  if (window.matchMedia("(max-aspect-ratio: 5/4)").matches) return "/videos/hero-square-v1.mp4";
  return "/videos/hero-wide-v2.mp4";
}

export default function HeroVideo({ pauseLabel = "Pause background video", playLabel = "Play background video" }: { pauseLabel?: string; playLabel?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState("");
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "")) return;
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => setSrc(cutForScreen()), 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => { window.removeEventListener("load", start); clearTimeout(timer); };
  }, []);

  const toggle = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => {});
    else element.pause();
  };

  if (!src) return null;
  return (
    <>
      <video
        ref={video}
        src={src}
        className={`hero__media hero__video ${ready ? "is-ready" : ""}`}
        autoPlay muted loop playsInline
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => { setReady(true); setPaused(false); }}
        onPause={() => setPaused(true)}
      />
      <button type="button" className="hero__pause" onClick={toggle} aria-label={paused ? playLabel : pauseLabel}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </>
  );
}
