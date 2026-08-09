"use client";

import { useEffect, useRef } from "react";
import type { GuestbookMessage } from "@/hooks/useGuestbook";

type Props = {
  messages: GuestbookMessage[];
};

const NAME_COLORS = [
  "text-red-400",
  "text-orange-400",
  "text-yellow-400",
  "text-lime-400",
  "text-cyan-400",
];

export const getNameColor = (name: string) => {
  let hash = 0;

  for (let i = 0; i < name.length; i++) {
    hash += name.charCodeAt(i);
  }

  return NAME_COLORS[hash % NAME_COLORS.length];
};

export default function GuestbookList({
  messages,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // messages는 최신 → 오래된 순
  // 화면에서는 오래된 → 최신 순
  const visibleMessages = [...messages].reverse();

  useEffect(() => {
    const element = scrollRef.current;

    if (!element) return;

    const scrollToBottom = () => {
      element.scrollTop = element.scrollHeight;
    };

    scrollToBottom();

    const frame = requestAnimationFrame(() => {
      scrollToBottom();
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [messages]);

  return (
    <div
      ref={scrollRef}
      className="
        h-full
        min-h-0
        w-full

        overflow-y-auto
        overscroll-contain
        touch-pan-y

        hide-scrollbar

        px-4
        py-2
        pb-16
      "
    >
      {visibleMessages.map((item) => (
        <div
          key={item.id}
          className="
            flex
            gap-4

            text-sm
            leading-7
          "
        >
          <span
            className={`
              w-24
              shrink-0
              truncate

              font-semibold

              ${getNameColor(item.name)}
            `}
          >
            {item.name}
          </span>

          <span
            className="
              min-w-0
              flex-1

              break-all
              [overflow-wrap:anywhere]
            "
          >
            {item.message}
          </span>
        </div>
      ))}
    </div>
  );
}