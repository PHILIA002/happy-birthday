"use client";

import { Bell } from "lucide-react";
import { useEffect, useState } from "react";

import Countdown from "./Countdown";
import Links from "./Links";
import ThemeToggle from "./ThemeToggle";
import NoticeToast from "../common/NoticeToast";

export default function Header() {
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [noticeAutoClose, setNoticeAutoClose] = useState(false);

  // 처음 한 번만 자동 표시
  useEffect(() => {
    const shown = sessionStorage.getItem("notice-toast");

    if (shown) return;

    const t = setTimeout(() => {
      setNoticeAutoClose(true);
      setNoticeOpen(true);

      sessionStorage.setItem("notice-toast", "true");
    }, 300);

    return () => clearTimeout(t);
  }, []);

  // 벨 버튼 토글
  const toggleNotice = () => {
    if (noticeOpen) {
      // 열려 있으면 닫기
      setNoticeOpen(false);
    } else {
      // 닫혀 있으면 열기
      setNoticeAutoClose(false);
      setNoticeOpen(true);
    }
  };

  return (
    <>
      <header
        className="
          fixed
          top-0
          left-0
          right-0
          z-50

          h-14
          lg:h-16

          px-4
          lg:px-10

          flex
          items-center
          justify-between

          bg-[var(--bg-main)]

          border-b
          border-[var(--primary)]/40
        "
      >
        <div className="min-w-0">
          <Countdown />
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          {/* 공지사항 버튼 */}
          <button
            type="button"
            onClick={toggleNotice}
            aria-label="공지사항 열기/닫기"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center

              rounded-lg

              text-[var(--text-sub)]

              transition-all
              duration-200

              hover:bg-[var(--primary)]/10
              hover:text-[var(--primary)]

              cursor-pointer
            "
          >
            <Bell size={18} />
          </button>

          <Links />

          <ThemeToggle />
        </div>
      </header>

      <NoticeToast
        open={noticeOpen}
        onClose={() => setNoticeOpen(false)}
        autoClose={noticeAutoClose}
      />
    </>
  );
}