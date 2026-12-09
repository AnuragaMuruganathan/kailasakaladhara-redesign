"use client";
import { useEffect, useRef, useState } from "react";
import { imgSrc } from "./Pic";

/** Studio walkthrough: autoplay, muted, looping, no controls. Reduced-motion visitors see the poster. */
export default function StudioVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    else ref.current?.play().catch(() => {});
  }, []);
  const poster = imgSrc("studio-poster");
  if (still) return <img src={poster} alt="Kailasa Kaladhara dance studio, Haralur" width={848} height={480} className="vid" />;
  return (
    <video
      ref={ref}
      className="vid"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      disablePictureInPicture
      disableRemotePlayback
      aria-label="Walkthrough of the Kailasa Kaladhara dance studio in Haralur"
      tabIndex={-1}
    >
      <source src="/media/studio-walkthrough.mp4" type="video/mp4" />
    </video>
  );
}
