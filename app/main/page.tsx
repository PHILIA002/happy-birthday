"use client";

import ChatBoard from "@/components/guestbook/ChatBoard";
import MusicController from "@/components/music/MusicController";
import MusicHero from "@/components/music/MusicHero";
import MusicPlaylist from "@/components/music/MusicPlaylist";

export default function MainPage() {
  return (
    <main
      className="
        h-[calc(100dvh-64px)]

        flex
        flex-col

        lg:h-[70vh]
        lg:pt-4
        lg:px-8
        lg:flex-row
        lg:gap-[2%]
      "
    >
      <section
        className="
          z-10

          h-[40dvh]
          shrink-0

          lg:w-[70%]
          lg:h-auto
          lg:flex-none
        "
      >
        <MusicHero />

        <div
          className="
            hidden
            lg:flex
            lg:flex-col
            lg:gap-4

            mt-3
          "
        >
          <MusicController />
          <MusicPlaylist />
        </div>
      </section>

      <aside
        className="
          flex-1
          min-h-0
          overflow-hidden
          hide-scrollbar

          lg:w-[28%]
          lg:h-full
          lg:flex-none

          lg:rounded-2xl
          lg:border
          lg:border-[var(--border)]
          lg:overflow-hidden
        "
      >
        <ChatBoard />
      </aside>
    </main>
  );
}