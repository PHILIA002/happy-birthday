"use client";

import { useEffect } from "react";
import YouTube from "react-youtube";

import { usePlayer } from "./MusicPlayerProvider";

export default function GlobalMusicPlayer() {
  const {
    currentMusic,
    player,

    setPlayer,
    setPlaying,
    setCurrentTime,
    setDuration,

    next,

    hasStarted,

    volume,
    muted,
  } = usePlayer();

  // 재생시간 업데이트
  useEffect(() => {
    if (!player) return;

    const interval = window.setInterval(() => {
      try {
        const current = player.getCurrentTime();
        const total = player.getDuration();

        if (Number.isFinite(current)) {
          setCurrentTime(current);
        }

        if (
          Number.isFinite(total) &&
          total > 0
        ) {
          setDuration(total);
        }
      } catch {
        // player 준비 전
      }
    }, 250);

    return () => {
      window.clearInterval(interval);
    };
  }, [
    player,
    setCurrentTime,
    setDuration,
  ]);

  return (
    <div
      className="
        fixed
        bottom-0
        left-0

        h-[180px]
        w-[320px]

        overflow-hidden

        opacity-0
        pointer-events-none

        z-0
      "
    >
      <YouTube
        key={currentMusic.videoId}
        videoId={currentMusic.videoId}
        opts={{
          width: "320",
          height: "180",

          playerVars: {
            autoplay: 0,
            controls: 0,
            playsinline: 1,
            rel: 0,
          },
        }}
        onReady={(event) => {
          const youtubePlayer = event.target;

          setPlayer(youtubePlayer);

          youtubePlayer.setVolume(volume);

          if (muted) {
            youtubePlayer.mute();
          }

          const total =
            youtubePlayer.getDuration();

          if (
            Number.isFinite(total) &&
            total > 0
          ) {
            setDuration(total);
          }

          /*
           * 중요
           *
           * 처음 사이트에 들어왔을 때는
           * 절대 재생하지 않는다.
           *
           * 사용자가 이미 재생을 시작한 뒤
           * 곡이 변경된 경우에만 재생한다.
           */
          if (hasStarted) {
            youtubePlayer.playVideo();
          }
        }}
        onPlay={() => {
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
        }}
        onError={(event) => {
          console.error(
            "YouTube ERROR:",
            event.data
          );
        }}
        onEnd={() => {
          setCurrentTime(0);
          setPlaying(false);

          next();
        }}
      />
    </div>
  );
}