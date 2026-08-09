"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

import type { YouTubePlayer } from "react-youtube";
import type { Swiper as SwiperType } from "swiper";

import {
  MUSIC_LIST,
  type MusicItem,
} from "@/data/music";

type Context = {
  currentIndex: number;
  setCurrentIndex: Dispatch<SetStateAction<number>>;

  currentMusic: MusicItem;

  opened: boolean;
  setOpened: Dispatch<SetStateAction<boolean>>;

  playing: boolean;
  setPlaying: Dispatch<SetStateAction<boolean>>;

  hasStarted: boolean;
  setHasStarted: Dispatch<SetStateAction<boolean>>;

  volume: number;
  setVolume: Dispatch<SetStateAction<number>>;

  muted: boolean;
  setMuted: Dispatch<SetStateAction<boolean>>;

  currentTime: number;
  setCurrentTime: Dispatch<SetStateAction<number>>;

  duration: number;
  setDuration: Dispatch<SetStateAction<number>>;

  player: YouTubePlayer | null;
  setPlayer: Dispatch<SetStateAction<YouTubePlayer | null>>;

  imageSwiper: SwiperType | null;
  setImageSwiper: Dispatch<SetStateAction<SwiperType | null>>;

  infoSwiper: SwiperType | null;
  setInfoSwiper: Dispatch<SetStateAction<SwiperType | null>>;

  play: () => void;
  pause: () => void;
  togglePlay: () => void;

  next: () => void;
  prev: () => void;

  seek: (time: number) => void;

  toggleMute: () => void;
  changeVolume: (value: number) => void;
};

const PlayerContext = createContext<Context | null>(null);

export function MusicPlayerProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);

  // 사용자가 최초로 재생 버튼을 눌렀는지
  const [hasStarted, setHasStarted] = useState(false);

  const [volume, setVolume] = useState(100);
  const [muted, setMuted] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [player, setPlayer] =
    useState<YouTubePlayer | null>(null);

  const [imageSwiper, setImageSwiper] =
    useState<SwiperType | null>(null);

  const [infoSwiper, setInfoSwiper] =
    useState<SwiperType | null>(null);

  const currentMusic = MUSIC_LIST[currentIndex];

  // 재생
  const play = () => {
    if (!player) return;

    setHasStarted(true);
    setOpened(true);

    player.playVideo();
  };

  // 일시정지
  const pause = () => {
    if (!player) return;

    player.pauseVideo();
  };

  // 재생 / 일시정지
  const togglePlay = () => {
    if (!player) return;

    if (playing) {
      player.pauseVideo();
      return;
    }

    // 사용자가 직접 재생 버튼을 누른 것
    setHasStarted(true);
    setOpened(true);

    player.playVideo();
  };

  // 다음 곡
  const next = () => {
    const nextIndex =
      (currentIndex + 1) % MUSIC_LIST.length;

    setCurrentIndex(nextIndex);

    imageSwiper?.slideToLoop(nextIndex);
    infoSwiper?.slideToLoop(nextIndex);

    setCurrentTime(0);
    setDuration(0);

    setOpened(true);

    // 이미 재생을 시작한 상태라면
    // 다음 곡도 자동재생
    if (hasStarted) {
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  };

  // 이전 곡
  const prev = () => {
    const prevIndex =
      (currentIndex - 1 + MUSIC_LIST.length) %
      MUSIC_LIST.length;

    setCurrentIndex(prevIndex);

    imageSwiper?.slideToLoop(prevIndex);
    infoSwiper?.slideToLoop(prevIndex);

    setCurrentTime(0);
    setDuration(0);

    setOpened(true);

    if (hasStarted) {
      setPlaying(true);
    } else {
      setPlaying(false);
    }
  };

  // 재생 위치 이동
  const seek = (time: number) => {
    if (!player) return;

    const nextTime = Math.max(
      0,
      Math.min(time, duration || 0)
    );

    player.seekTo(nextTime, true);
    setCurrentTime(nextTime);
  };

  // 음소거
  const toggleMute = () => {
    if (!player) return;

    if (muted) {
      player.unMute();
      player.setVolume(volume);
      setMuted(false);
    } else {
      player.mute();
      setMuted(true);
    }
  };

  // 볼륨
  const changeVolume = (value: number) => {
    const nextVolume = Math.max(
      0,
      Math.min(100, value)
    );

    setVolume(nextVolume);

    if (!player) return;

    if (nextVolume === 0) {
      player.mute();
      setMuted(true);
      return;
    }

    player.unMute();
    player.setVolume(nextVolume);
    setMuted(false);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentIndex,
        setCurrentIndex,

        currentMusic,

        opened,
        setOpened,

        playing,
        setPlaying,

        hasStarted,
        setHasStarted,

        volume,
        setVolume,

        muted,
        setMuted,

        currentTime,
        setCurrentTime,

        duration,
        setDuration,

        player,
        setPlayer,

        imageSwiper,
        setImageSwiper,

        infoSwiper,
        setInfoSwiper,

        play,
        pause,
        togglePlay,

        next,
        prev,

        seek,

        toggleMute,
        changeVolume,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error(
      "usePlayer must be used within MusicPlayerProvider"
    );
  }

  return context;
}