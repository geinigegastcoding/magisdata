"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import { film } from "@/content/film";

/** Tot de klik staat er alleen een afbeelding; zonder JavaScript opent de knop het filmbestand. */
export function FilmPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className="film-player">
      <video aria-label={film.name} controls={started} height={1080} playsInline poster={film.poster} preload="none" ref={video} tabIndex={started ? 0 : -1} width={1920}>
        <source src={film.src} type="video/mp4" />
        {film.description}
      </video>
      {started ? null : (
        <a
          className="film-play focus-ring"
          data-track-cta="film"
          href={film.src}
          onClick={(event) => {
            event.preventDefault();
            setStarted(true);
            video.current?.focus();
            // Weigert de browser, dan staat de gewone bediening er al.
            video.current?.play().catch(() => {});
          }}
        >
          <Play aria-hidden="true" fill="currentColor" size={18} /> Bekijk de film
        </a>
      )}
    </div>
  );
}
