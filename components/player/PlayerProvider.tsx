"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { parseVideoUrl, type VideoItem } from "@/data/player";

type PlayerContextType = {
  currentVideo: VideoItem | null;
  playing: boolean;
  addVideo: (url: string) => boolean;
  removeVideo: () => void;
};

const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentVideo, setCurrentVideo] = useState<VideoItem | null>(null);
  const [playing, setPlaying] = useState(false);

  const addVideo = useCallback((url: string) => {
    const video = parseVideoUrl(url);

    if (!video) return false;

    setCurrentVideo(video);
    setPlaying(true);

    return true;
  }, []);

  const removeVideo = useCallback(() => {
    setCurrentVideo(null);
    setPlaying(false);
  }, []);

  const value = useMemo(
    () => ({
      currentVideo,
      playing,
      addVideo,
      removeVideo,
    }),
    [currentVideo, playing, addVideo, removeVideo]
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used within PlayerProvider");
  }

  return context;
}
