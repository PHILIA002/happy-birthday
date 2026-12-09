"use client";

import { usePlayer } from "./PlayerProvider";

export default function Hero() {
  const { currentVideo } = usePlayer();

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-sub)] transition-colors duration-300">
      {/* 배경 */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-[var(--primary)]/10
          via-[var(--bg-sub)]
          to-[var(--surface-soft)]
          transition-colors duration-300
        "
      />

      {currentVideo ? (
        <>
          {/* 영상 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="aspect-video h-auto max-h-[85%] w-[90%] overflow-hidden rounded-2xl bg-black shadow-2xl">
              <iframe
                key={currentVideo.id}
                src={currentVideo.embedUrl}
                title="Video Player"
                className="h-full w-full border-0"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 bg-black/10" />

          <div className="absolute bottom-4 left-6 z-10">
            <h2 className="text-xl font-bold text-white">
              {currentVideo.platform === "youtube" ? "YouTube" : "SOOP VOD"}
            </h2>
            <p className="mt-1 text-sm text-white/70">
              등록된 영상 재생
            </p>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg font-semibold text-[var(--text-main)]">
              재생할 영상이 없습니다.
            </p>
            <p className="mt-2 text-sm text-[var(--text-sub)]">
              YouTube 또는 SOOP 영상 주소를 등록해 주세요.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
