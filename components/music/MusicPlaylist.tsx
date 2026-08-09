"use client";

import { MUSIC_LIST } from "@/data/music";
import { usePlayer } from "./MusicPlayerProvider";

export default function MusicPlaylist() {
  const {
    currentIndex,
    setCurrentIndex,
    imageSwiper,
    infoSwiper,
  } = usePlayer();

  return (
    <div
      className="
        flex
        w-full
        min-w-0
        gap-[clamp(4px,0.6vw,10px)]

        overflow-x-auto
        hide-scrollbar

        pb-1
      "
    >
      {MUSIC_LIST.map((music, index) => (
        <button
          key={music.videoId}
          type="button"
          onClick={() => {
            setCurrentIndex(index);

            imageSwiper?.slideToLoop(index);
            infoSwiper?.slideToLoop(index);
          }}
          className={`
            flex
            min-w-0
            shrink
            items-center

            gap-[clamp(4px,0.6vw,10px)]

            rounded-[clamp(10px,1vw,16px)]
            border

            px-[clamp(6px,0.8vw,12px)]
            py-[clamp(4px,0.5vw,8px)]

            transition-all
            duration-200

            cursor-pointer
            select-none

            ${
              currentIndex === index
                ? "border-[var(--primary)] bg-[var(--primary)]/10"
                : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]/40"
            }
          `}
        >
          <img
            src={music.thumbnail}
            alt={music.title}
            className="
              h-[clamp(28px,3vw,48px)]
              w-[clamp(28px,3vw,48px)]

              shrink-0

              rounded-[clamp(6px,0.7vw,10px)]

              object-cover
            "
          />

          <div className="min-w-0 flex-1 text-left">
            <p
              className={`
                truncate

                text-[clamp(9px,0.9vw,14px)]
                font-semibold

                ${
                  currentIndex === index
                    ? "text-[var(--primary)]"
                    : "text-[var(--text-main)]"
                }
              `}
            >
              {music.title}
            </p>

            <p
              className="
                mt-0.5
                truncate

                text-[clamp(7px,0.7vw,12px)]
                text-[var(--text-sub)]
              "
            >
              니니밍 오리지널곡 {index + 1}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}