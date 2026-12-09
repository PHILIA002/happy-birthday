"use client";

import { useState, type FormEvent } from "react";
import { Link2, Play } from "lucide-react";

import { usePlayer } from "./PlayerProvider";
import { useToast } from "@/components/common/ToastProvider";

export default function AddForm() {
  const { addVideo, currentVideo, removeVideo } = usePlayer();
  const { toast } = useToast();

  const [url, setUrl] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      toast("영상 주소를 입력해 주세요.", "error");
      return;
    }

    const success = addVideo(trimmedUrl);

    if (!success) {
      toast("올바른 YouTube 또는 SOOP VOD 주소를 입력해 주세요.", "error");
      return;
    }

    setUrl("");
    toast("영상이 등록되었습니다.", "success");
  };

  const handleRemove = () => {
    removeVideo();
    toast("재생 영상이 삭제되었습니다.", "info");
  };

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Link2
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-sub)]"
          />

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="YouTube 또는 SOOP 영상 주소"
            className="
              h-11 w-full rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
              pl-10 pr-3
              text-sm text-[var(--text-main)]
              outline-none
              placeholder:text-[var(--text-sub)]
              focus:border-[var(--primary-soft)]
            "
          />
        </div>

        <button
          type="submit"
          className="
            flex h-11 shrink-0 items-center gap-2
            rounded-lg bg-[var(--primary)]
            px-4 text-sm font-semibold text-white
            transition hover:bg-[var(--primary-strong)]
            cursor-pointer
          "
        >
          <Play size={16} fill="currentColor" />
          재생
        </button>
      </form>

      {currentVideo && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
          <div className="min-w-0">
            <p className="text-xs text-[var(--text-sub)]">
              등록된 영상
            </p>

            <p className="truncate text-sm text-[var(--text-main)]">
              {currentVideo.platform === "youtube"
                ? "YouTube"
                : "SOOP VOD"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="shrink-0 text-xs text-[var(--text-sub)] transition hover:text-red-400"
          >
            삭제
          </button>
        </div>
      )}
    </div>
  );
}
