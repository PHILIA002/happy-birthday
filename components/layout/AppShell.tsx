
"use client";

import { usePathname } from "next/navigation";

import Header from "./Header";
import Hero from "@/components/player/Hero";
import AddForm from "@/components/player/AddForm";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isIntro = pathname === "/";

  if (isIntro) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />

      <div className="h-[calc(100dvh-64px)] pt-14 lg:pt-16">
        <main className="flex h-full min-h-0 flex-col lg:flex-row lg:gap-[2%] lg:px-8 lg:pt-4">
          <section className="flex min-h-0 flex-1 flex-col lg:w-[70%] lg:flex-none">
            <div className="min-h-0 flex-1">
              <Hero />
            </div>

            <div className="shrink-0">
              <AddForm />
            </div>
          </section>

          <aside className="min-h-0 flex-1 overflow-hidden hide-scrollbar lg:w-[28%] lg:flex-none lg:rounded-2xl lg:border lg:border-[var(--border)]">
            {children}
          </aside>
        </main>
      </div>
    </>
  );
}
