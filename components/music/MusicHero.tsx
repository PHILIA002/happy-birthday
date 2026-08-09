"use client";

import { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Controller } from "swiper/modules";

import "swiper/css";

import { MUSIC_LIST } from "@/data/music";
import { usePlayer } from "./MusicPlayerProvider";

export default function MusicHero() {
  const {
    currentIndex,
    setCurrentIndex,

    imageSwiper,
    setImageSwiper,

    infoSwiper,
  } = usePlayer();

  const [isMobile, setIsMobile] = useState(false);

  // 모바일 여부
  useEffect(() => {
    const update = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    update();

    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("resize", update);
    };
  }, []);

  // 현재 곡과 Swiper 동기화
  useEffect(() => {
    if (
      imageSwiper &&
      imageSwiper.realIndex !== currentIndex
    ) {
      imageSwiper.slideToLoop(currentIndex);
    }

    if (
      infoSwiper &&
      infoSwiper.realIndex !== currentIndex
    ) {
      infoSwiper.slideToLoop(currentIndex);
    }
  }, [
    currentIndex,
    imageSwiper,
    infoSwiper,
  ]);

  return (
    <Swiper
      modules={[Controller]}
      loop
      allowTouchMove={isMobile}
      controller={{
        control: infoSwiper ?? undefined,
      }}
      onSwiper={setImageSwiper}
      onSlideChange={(swiper) => {
        const index = swiper.realIndex;

        if (index !== currentIndex) {
          setCurrentIndex(index);
        }
      }}
      initialSlide={currentIndex}
      className="h-full w-full"
    >
      {MUSIC_LIST.map((music, index) => (
        <SwiperSlide key={music.videoId}>
          <div className="relative h-full w-full overflow-hidden">
            {/* 배경 */}
            <img
              src={music.thumbnail}
              alt=""
              className="
                absolute
                inset-0

                h-full
                w-full

                scale-110
                object-cover

                blur-2xl
                opacity-40
              "
            />

            {/* 앨범 이미지 */}
            <div
              className="
                absolute
                inset-0

                flex
                items-center
                justify-center
              "
            >
              <img
                src={music.thumbnail}
                alt={music.title}
                className="
                  max-h-[85%]
                  max-w-[85%]

                  rounded-2xl
                  object-contain

                  shadow-2xl

                  transition-transform
                  duration-300

                  hover:scale-[1.03]
                "
              />
            </div>

            {/* 어두운 오버레이 */}
            <div
              className="
                pointer-events-none

                absolute
                inset-0

                bg-black/10
              "
            />

            {/* 모바일 제목 */}
            <div
              className="
                absolute
                bottom-4
                left-6
                z-40

                lg:hidden
              "
            >
              <h2 className="text-xl font-bold text-white">
                {music.title}
              </h2>

              <p className="mt-2 text-sm text-white/70">
                니니밍 오리지널곡 {index + 1}
              </p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}