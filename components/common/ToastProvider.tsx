"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type ToastType = "success" | "error" | "info";

type ToastItem = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastContextType = {
  toast: (message: string, type?: ToastType) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

function ToastMessage({
  item,
  onClose,
}: {
  item: ToastItem;
  onClose: (id: number) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(item.id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [item.id, onClose]);

  const styles = {
    success: "border-purple-500/30 text-purple-300",
    error: "border-red-500/30 text-red-300",
    info: "border-white/10 text-white/80",
  };

  const icons = {
    success: "✓",
    error: "!",
    info: "i",
  };

  return (
    <div
      role="status"
      className={`flex min-w-[260px] items-center gap-3 rounded-xl border bg-[#1b1b23] px-4 py-3 shadow-2xl animate-in slide-in-from-right-4 fade-in duration-200 ${styles[item.type]}`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
        {icons[item.type]}
      </span>

      <p className="flex-1 text-sm text-white/90">{item.message}</p>

      <button
        type="button"
        onClick={() => onClose(item.id)}
        className="text-white/40 transition hover:text-white"
        aria-label="알림 닫기"
      >
        ×
      </button>
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, type: ToastType = "info") => {
      const id = Date.now() + Math.random();

      setItems((prev) => [
        ...prev,
        { id, message, type },
      ]);
    },
    []
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}

      <div className="pointer-events-none fixed left-1/2 top-20 z-[9999] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        {items.map((item) => (
          <div key={item.id} className="pointer-events-auto">
            <ToastMessage item={item} onClose={removeToast} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
