"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  slide: any;
  visibleLines: number;
};

export default function StorySlide({
  slide,
  visibleLines,
}: Props) {
  if (slide.type === "photo") {
    return (
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <div className="space-y-5">
            {slide.lines
              .slice(0, visibleLines)
              .map((line: string, index: number) => (
                <motion.p
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  className="
                    text-xl
                    md:text-3xl
                    font-light
                    leading-relaxed
                    text-neutral-800
                  "
                >
                  {line}
                </motion.p>
              ))}
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div
            className="
              bg-white
              p-3
              rounded-[24px]
              shadow-xl
              rotate-2
            "
          >
            <Image
              src={slide.image}
              alt=""
              width={450}
              height={550}
              className="
                rounded-[18px]
                object-cover
              "
            />
          </div>

          <p
            className="
              mt-5
              max-w-sm
              text-center
              text-sm
              leading-relaxed
              text-neutral-500
            "
          >
            {slide.caption}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="space-y-6">
        {slide.lines
          .slice(0, visibleLines)
          .map((line: string, index: number) => (
            <motion.p
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className={
                line === "🌷"
                  ? "text-[120px]"
                  : slide.type === "intro"
                    ? index === 1
                      ? "text-5xl md:text-7xl font-light"
                      : "text-xl md:text-2xl text-neutral-500"
                    : slide.type === "center"
                      ? "text-4xl md:text-6xl font-light leading-relaxed"
                      : slide.type === "final"
                        ? "text-3xl md:text-5xl font-light leading-relaxed"
                        : "text-2xl md:text-4xl"
              }
            >
              {line}
            </motion.p>
          ))}
      </div>
    </div>
  );
}