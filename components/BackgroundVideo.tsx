"use client";

import { useEffect, useRef } from "react";

/**
 * Full-screen flying-toasters video (black knocked out via screen blend against
 * the body gradient). Pauses on its current frame when the visitor has
 * "reduce motion" turned on, and resumes if they turn it off.
 */
export function BackgroundVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (mq.matches) video.pause();
      else video.play().catch(() => {});
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      className="pointer-events-none fixed inset-0 z-[1] h-screen w-screen object-cover mix-blend-screen"
      src={src}
    />
  );
}
