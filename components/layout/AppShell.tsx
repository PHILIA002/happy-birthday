"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";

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

      <div className="h-full pt-12 lg:pt-16">
        {children}
      </div>
    </>
  );
}