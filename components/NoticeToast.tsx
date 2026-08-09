"use client";

import { Bell, X } from "lucide-react";
import { useEffect } from "react";

import { NOTICES } from "@/data/notice";

interface NoticeToastProps {
  open: boolean;
  onClose: () => void;
  duration?: number;
  autoClose?: boolean;
}

export default function NoticeToast({
  open,
  onClose,
  duration = 5000,
  autoClose = false,
}: NoticeToastProps) {
  useEffect(() => {
    if (!open || !autoClose) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [open, autoClose, duration, onClose]);

  if (!open) return null;

  return (
    <div
      className="
        fixed
        top-10
        left-1/2
        -translate-x-1/2
        z-[999]

        w-[92%]
        max-w-lg
      "
    >
      <div
        className="
          relative
          overflow-hidden

          rounded-2xl
          border
          border-[var(--border)]

          bg-[var(--surface)]

          shadow-[0_12px_40px_rgba(124,58,237,0.15)]
        "
      >
        {/* 상단 컬러 라인 */}
        <div
          className="
            absolute
            inset-x-0
            top-0
            h-1

            bg-gradient-to-r
            from-[var(--primary-soft)]
            via-[var(--primary)]
            to-[var(--primary-strong)]
          "
        />

        <div className="flex items-start gap-4 px-5 py-4">
          {/* 아이콘 */}
          <div
            className="
              flex
              h-11
              w-11
              shrink-0
              items-center
              justify-center

              rounded-xl

              bg-[var(--primary)]/10
              text-[var(--primary)]
            "
          >
            <Bell size={20} />
          </div>

          {/* 내용 */}
          <div className="min-w-0 flex-1">
            <p
              className="
                text-sm
                font-semibold

                text-[var(--primary)]
              "
            >
              20260809 업데이트
            </p>

            <div className="mt-3 space-y-4">
              {NOTICES.map((notice, index) => (
                <div key={index}>
                  <p
                    className="
                      text-sm
                      font-semibold
                      leading-5

                      text-[var(--text-main)]
                    "
                  >
                    {notice.title}
                  </p>

                  {notice.items.length > 0 && (
                    <ul className="mt-1.5 space-y-1">
                      {notice.items.map((item, itemIndex) => (
                        <li
                          key={itemIndex}
                          className="
                            flex
                            items-start
                            gap-2

                            text-sm
                            leading-5

                            text-[var(--text-sub)]
                          "
                        >
                          <span
                            className="
                              mt-[7px]
                              h-1
                              w-1
                              shrink-0
                              rounded-full

                              bg-[var(--primary)]
                            "
                          />

                          <span className="break-words">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 닫기 */}
          <button
            type="button"
            onClick={onClose}
            aria-label="공지사항 닫기"
            className="
              flex
              h-8
              w-8
              shrink-0
              items-center
              justify-center

              rounded-lg

              text-[var(--text-sub)]

              transition-colors

              hover:bg-[var(--bg-sub)]
              hover:text-[var(--primary)]

              cursor-pointer
            "
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}