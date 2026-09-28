import { useEffect, useRef, useState } from "react";

const videoUrl =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104303_0c6d60b2-9353-408e-9449-585108a22fb5.mp4";
const posterUrl =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/130837c4-0244-4f37-9c61-8d801d93fd29.jpg";

export default function HeroFilm({ motion }: { motion: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [requested, setRequested] = useState(motion);

  useEffect(() => {
    if (motion) setRequested(true);
    const element = video.current;
    if (!element) return;
    let visible = true;
    const sync = () => {
      if (motion && visible && !document.hidden && requested) {
        element.play()?.catch(() => {
          /* The poster remains if autoplay is unavailable. */
        });
      } else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    element.addEventListener("loadeddata", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      element.removeEventListener("loadeddata", sync);
      document.removeEventListener("visibilitychange", sync);
      element.pause();
    };
  }, [motion, requested]);

  return (
    <video
      ref={video}
      className="hero-film"
      autoPlay={motion}
      muted
      loop
      playsInline
      preload={requested ? "auto" : "none"}
      poster={posterUrl}
      src={requested ? videoUrl : undefined}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
