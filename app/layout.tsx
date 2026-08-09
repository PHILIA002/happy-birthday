import "./globals.css";

import { MusicPlayerProvider } from "@/components/music/MusicPlayerProvider";
import GlobalMusicPlayer from "@/components/music/GlobalMusicPlayer";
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
        <MusicPlayerProvider>
          <AppShell>{children}</AppShell>

          <GlobalMusicPlayer />
        </MusicPlayerProvider>
      </body>
    </html>
  );
}