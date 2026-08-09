"use client";

import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

import { usePlayer } from "./MusicPlayerProvider";

function formatTime(time: number) {
  if (!Number.isFinite(time) || time < 0) {
    return "0:00";
  }

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

export default function MusicController() {
  const {
    currentMusic,

    playing,
    togglePlay,
    next,
    prev,

    currentTime,
    duration,
    seek,

    volume,
    muted,
    toggleMute,
    changeVolume,
  } = usePlayer();

  const progress =
    duration > 0
      ? Math.min((currentTime / duration) * 100, 100)
      : 0;

  return (
    <div
      className="
        relative
        z-[99999]

        flex
        w-full
        flex-col
        gap-2

        pointer-events-auto
      "
    >
      {/* 곡 제목 */}
      <div className="min-w-0">
        <p
          className="
            truncate
            text-sm
            font-semibold
            text-[var(--text-main)]
          "
        >
          {currentMusic.title}
        </p>
      </div>

      {/* 재생 진행바 */}
      <div className="flex items-center gap-2">
        <span
          className="
            w-8
            shrink-0

            text-right
            text-[10px]
            tabular-nums

            text-[var(--text-sub)]
          "
        >
          {formatTime(currentTime)}
        </span>

        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(currentTime, duration || 0)}
          onChange={(e) => {
            seek(Number(e.target.value));
          }}
          style={{
            background: `linear-gradient(
              to right,
              var(--primary) ${progress}%,
              var(--border) ${progress}%
            )`,
          }}
          className="
            h-1
            w-full
            min-w-0

            cursor-pointer
            appearance-none
            rounded-full

            accent-[var(--primary)]
          "
        />

        <span
          className="
            w-8
            shrink-0

            text-[10px]
            tabular-nums

            text-[var(--text-sub)]
          "
        >
          {formatTime(duration)}
        </span>
      </div>

      {/* 전체 컨트롤 */}
      <div className="relative flex w-full items-center">
        <div
          className="
            absolute
            left-1/2
            -translate-x-1/2

            flex
            items-center
            gap-8
          "
        >
          <button
            type="button"
            onClick={prev}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center

              rounded-xl

              transition-all
              duration-100

              hover:bg-[var(--primary)]/10
              hover:text-[var(--primary)]

              active:scale-90

              cursor-pointer
              select-none
            "
          >
            <SkipBack size={18} />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-[var(--primary)]
              text-white

              transition-all
              duration-100

              hover:scale-105
              active:scale-90

              cursor-pointer
              select-none
            "
          >
            {playing ? (
              <Pause size={18} />
            ) : (
              <Play
                size={18}
                className="ml-0.5"
              />
            )}
          </button>

          <button
            type="button"
            onClick={next}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center

              rounded-xl

              transition-all
              duration-100

              hover:bg-[var(--primary)]/10
              hover:text-[var(--primary)]

              active:scale-90

              cursor-pointer
              select-none
            "
          >
            <SkipForward size={18} />
          </button>
        </div>

        {/* 음량 - 오른쪽 */}
        <div className="ml-auto flex items-center gap-2">
          <div
            className="
              mr-4
              h-6
              w-px
              bg-[var(--border)]
            "
          />

          <button
            type="button"
            onClick={toggleMute}
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center

              rounded-xl

              transition-all
              duration-100

              hover:bg-[var(--primary)]/10
              hover:text-[var(--primary)]

              active:scale-90

              cursor-pointer
              select-none
            "
          >
            {muted || volume === 0 ? (
              <VolumeX size={18} />
            ) : (
              <Volume2 size={18} />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={muted ? 0 : volume}
            onChange={(e) => {
              changeVolume(Number(e.target.value));
            }}
            className="
              w-14
              sm:w-16

              h-1

              cursor-pointer
              appearance-none
              rounded-full

              bg-[var(--border)]
              accent-[var(--primary)]
            "
          />
        </div>
      </div>
    </div>
  );
}