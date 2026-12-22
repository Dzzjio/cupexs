"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "./Icons";

type Props = { id: string; title: string; poster: string; showTitle?: boolean; sizes?: string };

/** Shows a poster and loads the YouTube player only when it is asked for. */
export function Video({ id, title, poster, showTitle = true, sizes = "(max-width: 1600px) 100vw, 1472px" }: Props) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="video" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      <Image src={poster} alt="" fill sizes={sizes} />
      <span className={showTitle ? "video-label" : "video-label is-centered"}>
        <Play />{showTitle && <span>{title}</span>}
      </span>
    </button>
  );
}
