"use client";

import { X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import type { GuestbookMessage } from "@/hooks/useGuestbook";
import { getNameColor } from "@/components/guestbook/GuestbookList";
import { useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  messages: GuestbookMessage[];
};

export default function GuestbookModal({
  open,
  onClose,
  messages,
}: Props) {
  const [current, setCurrent] = useState(0);

  if (!open) return null;

  // 모달에서는 오래된 메시지 → 최신 메시지 순서
  const modalMessages = [...messages].reverse();

  return (
    <div
      onClick={onClose}
      className="
        fixed
        inset-0
        z-[999]

        flex
        items-center
        justify-center

        bg-black/60

        p-0
        sm:p-6
      "
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          flex
          h-[60vh]
          w-full
          max-w-2xl
          flex-col

          overflow-hidden

          rounded-2xl

          bg-[var(--surface)]
        "
      >
        <div
          className="
            flex
            h-14
            shrink-0
            items-center
            justify-between

            border-b
            border-[var(--border)]

            px-5
          "
        >
          <h2 className="font-semibold">
            방명록
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center

              rounded-md

              text-[var(--text-sub)]

              transition-colors

              hover:bg-[var(--surface-soft)]
              hover:text-[var(--primary)]

              cursor-pointer
            "
          >
            <X size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1">
          {modalMessages.length === 0 ? (
            <div
              className="
                flex
                h-full
                items-center
                justify-center

                text-sm
                text-[var(--text-sub)]
              "
            >
              방명록이 없습니다.
            </div>
          ) : (
            <>
              <Swiper
                slidesPerView={1}
                loop
                className="h-full"
                onSlideChange={(swiper) => {
                  setCurrent(swiper.realIndex);
                }}
              >
                {modalMessages.map((item) => (
                  <SwiperSlide key={item.id}>
                    <div
                      className="
                        flex
                        h-full
                        items-center
                        justify-center

                        p-6
                      "
                    >
                      <div
                        className="
                          flex
                          h-full
                          w-full
                          flex-col

                          px-6
                          py-5
                        "
                      >
                        <div>
                          <p
                            className={`
                              text-lg
                              font-bold
                              ${getNameColor(item.name)}
                            `}
                          >
                            {item.name}
                          </p>

                          <p className="mt-1 text-sm text-[var(--text-sub)]">
                            {new Date(
                              item.created_at
                            ).toLocaleString("ko-KR", {
                              year: "numeric",
                              month: "2-digit",
                              day: "2-digit",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>

                        <div
                          className="
                            flex
                            flex-1
                            items-center
                            justify-center

                            whitespace-pre-wrap
                            break-all

                            text-center
                            text-base
                            leading-8

                            text-[var(--text-main)]
                          "
                        >
                          {item.message}
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div
                className="
                  flex
                  h-14
                  items-center
                  justify-center
                  gap-4

                  border-t
                  border-[var(--border)]
                "
              >
                <div className="flex gap-2">
                  {modalMessages.map((_, index) => (
                    <div
                      key={index}
                      className={`
                        h-2
                        rounded-full

                        transition-all
                        duration-300

                        ${
                          current === index
                            ? "w-6 bg-[var(--primary)]"
                            : "w-2 bg-[var(--border)]"
                        }
                      `}
                    />
                  ))}
                </div>

                <span className="text-sm text-[var(--text-sub)]">
                  {current + 1} / {modalMessages.length}
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}