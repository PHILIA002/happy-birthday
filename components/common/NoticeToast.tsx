"use client";

import { useEffect } from "react";
import { Bell, X } from "lucide-react";

import { NOTICES } from "@/data/notice";
import NoticeItem from "./NoticeItem";

interface NoticeToastProps {
  open: boolean;
  onClose: () => void;
  duration?: number;
  autoClose?: boolean;
}

export default function NoticeToast({
  open,
  onClose,
  duration = 10000,
  autoClose = true,
}: NoticeToastProps) {
  useEffect(() => {
    if (!open || !autoClose) return;

    const timer = setTimeout(onClose, duration);

    return () => clearTimeout(timer);
  }, [open, autoClose, duration, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* 배경 장식 */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[var(--primary)] opacity-10 blur-3xl" />

        <div className="relative p-5">
          {/* 닫기 버튼 */}
          <button
            type="button"
            onClick={onClose}
            aria-label="공지 닫기"
            className="absolute right-4 top-4 rounded-lg p-2 text-[var(--text-sub)] transition hover:bg-[var(--surface-soft)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <X size={18} />
          </button>

          {/* 헤더 */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <Bell size={21} />
            </div>

            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--primary)]">
                NEW UPDATE
              </span>

              <h2 className="mt-0.5 text-lg font-bold text-[var(--text-main)]">
                니니밍 생일기념 사이트 V2
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[var(--text-sub)]">
            새롭게 추가된 기능들을 확인해 보세요!
          </p>

          {/* 공지 목록 */}
          <div className="mt-5 space-y-2">
            {NOTICES.map((notice, index) => (
              <NoticeItem key={index} notice={notice} />
            ))}
          </div>

          {/* 확인 버튼 */}
          <button
            type="button"
            onClick={onClose}
            className="mt-5 w-full rounded-xl bg-[var(--primary)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)] cursor-pointer"
          >
            확인했어요
          </button>
        </div>
      </div>
    </div>
  );
}