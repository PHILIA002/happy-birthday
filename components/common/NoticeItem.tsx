import type { Notice } from "@/data/notice";

interface NoticeItemProps {
  notice: Notice;
}

export default function NoticeItem({ notice }: NoticeItemProps) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-3">
      <p className="text-sm font-semibold text-[var(--text-main)]">
        {notice.title}
      </p>

      <ul className="mt-2 space-y-1.5">
        {notice.items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-sub)]"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--primary)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}