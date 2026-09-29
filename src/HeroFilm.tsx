import { useEffect, useRef } from "react";

const videoUrl =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260428_193507_4286c423-2fd9-4efd-92bd-91a939453fc1.mp4";

export default function HeroFilm({ motion }: { motion: boolean }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    let visible = true;
    const sync = () => {
      if (motion && visible && !document.hidden) {
        element.play()?.catch(() => {
          /* The still frame or navy fallback remains if autoplay is unavailable. */
        });
      } else element.pause();
    };
    const prepareStill = () => {
      // The replacement clip has no poster. Decode its own first frame without
      // playing for visitors who prefer reduced motion.
      if (!motion && element.currentTime === 0 && element.readyState >= 1) {
        element.currentTime = 0.001;
      }
      sync();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    element.addEventListener("loadeddata", sync);
    element.addEventListener("loadedmetadata", prepareStill);
    document.addEventListener("visibilitychange", sync);
    prepareStill();
    return () => {
      observer.disconnect();
      element.removeEventListener("loadeddata", sync);
      element.removeEventListener("loadedmetadata", prepareStill);
      document.removeEventListener("visibilitychange", sync);
      element.pause();
    };
  }, [motion]);

  return (
    <video
      ref={video}
      className="hero-film"
      autoPlay={motion}
      muted
      loop
      playsInline
      preload={motion ? "auto" : "metadata"}
      src={videoUrl}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
