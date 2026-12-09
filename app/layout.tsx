import "./globals.css";

import { PlayerProvider } from "@/components/player/PlayerProvider";
import { ToastProvider } from "@/components/common/ToastProvider";
import AppShell from "@/components/layout/AppShell";

import { Single_Day } from "next/font/google";

const singleDay = Single_Day({
  variable: "--single-day",
  weight: "400",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={singleDay.variable}>
      <body>
        <ToastProvider>
          <PlayerProvider>
            <AppShell>{children}</AppShell>
          </PlayerProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
