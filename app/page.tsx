"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import StorySlide from "./components/StorySlide";
import EndingScreen from "./components/EndingScreen";
import { slides } from "./data";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleLines, setVisibleLines] = useState(1);

  const [ending, setEnding] = useState<
    "main" | "yes" | "no"
  >("main");

  const slide = slides[currentSlide];

  useEffect(() => {
    setVisibleLines(1);

    const timers: ReturnType<typeof setTimeout>[] = [];

    slide.lines.forEach((_: string, index: number) => {
      if (index === 0) return;

      const timer = setTimeout(() => {
        setVisibleLines(index + 1);
      }, index * 1500);

      timers.push(timer);
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [currentSlide, slide]);

  const showButton =
    visibleLines === slide.lines.length;

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const isLast =
    currentSlide === slides.length - 1;

  if (ending === "yes") {
    return (
      <EndingScreen type="yes" />
    );
  }

  if (ending === "no") {
    return (
      <EndingScreen
        type="no"
        onRetry={() => setEnding("yes")}
      />
    );
  }

  return (
    <main
      className="
        min-h-screen
        bg-gradient-to-b
        from-white
        to-pink-50
        px-6
        py-10
        flex
        items-center
        justify-center
      "
    >
      <div className="w-full max-w-6xl">

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <StorySlide
              slide={slide}
              visibleLines={visibleLines}
            />
          </motion.div>
        </AnimatePresence>

        {showButton && !isLast && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="flex justify-center"
          >
            <button
              onClick={nextSlide}
              className="
                mt-12
                rounded-full
                bg-pink-100
                px-8
                py-4
                text-lg
                transition-all
                hover:scale-105
                shadow-md
              "
            >
              {slide.button}
            </button>
          </motion.div>
        )}

        {isLast && showButton && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            className="
              mt-14
              flex
              flex-col
              gap-4
              items-center
            "
          >
            <button
              onClick={() => setEnding("yes")}
              className="
                rounded-full
                bg-pink-200
                px-12
                py-5
                text-xl
                hover:scale-105
                transition
                shadow-md
              "
            >
              ❤️ Да, пойду
            </button>

            <button
              onClick={() => setEnding("no")}
              className="
                rounded-full
                border
                border-neutral-300
                px-12
                py-5
                text-xl
                transition
              "
            >
              🤍 Нет
            </button>
          </motion.div>
        )}
      </div>

      <div
        className="
          fixed
          bottom-8
          left-1/2
          -translate-x-1/2
          text-pink-200
          text-2xl
          animate-pulse
        "
      >
        ♡
      </div>
    </main>
  );
}