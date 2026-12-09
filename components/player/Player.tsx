"use client";

import { usePlayer } from "./PlayerProvider";

export default function Player() {
  const { currentVideo } = usePlayer();

  if (!currentVideo) return null;

  return (
    <div
      id="persistent-video-player"
      className="fixed z-50 overflow-hidden rounded-2xl bg-black"
      style={{
        width: "1px",
        height: "1px",
        left: "-10px",
        top: "-10px",
      }}
    >
      <iframe
        key={currentVideo.id}
        src={currentVideo.embedUrl}
        title="Persistent Video Player"
        className="h-full w-full border-0"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
