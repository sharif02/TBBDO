import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from "react-icons/fa6";
import SlideArt from "./SlideArt";
import { slides } from "../../data/slides";
import { asset } from "../../utils/asset";
import { toBn } from "../../utils/format";

const SLIDE_TIME = 7000;
const ease = [0.2, 0.8, 0.2, 1];

export default function HeroSlider() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false); // user nije pause koreche
  const [held, setHeld] = useState(false); // mouse ba keyboard focus slider er upor
  const playing = !stopped && !reducedMotion;
  const current = slides[index];

  const go = (next) => setIndex((next + slides.length) % slides.length);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [index, playing, held]);

  const control = `grid size-12 place-items-center rounded-full transition-colors ${
    current.dark ? "bg-white/15 text-white hover:bg-white/30" : "bg-ink/10 text-ink hover:bg-ink/20"
  }`;

  return (
    <motion.section
      id="home"
      aria-roledescription="carousel"
      aria-label="প্রধান স্লাইডার"
      initial={false}
      animate={{ backgroundColor: current.background }}
      transition={{ duration: 0.6 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      onPanEnd={(e, info) => {
        if (Math.abs(info.offset.x) > 60 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
          go(index + (info.offset.x < 0 ? 1 : -1));
        }
      }}
      style={{ touchAction: "pan-y" }}
      className="relative overflow-hidden"
    >
      <div className="shell grid">
        {slides.map((slide, i) => {
          const active = i === index;
          const offset = i < index ? -70 : 70;
          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${toBn(i + 1)} / ${toBn(slides.length)}`}
              inert={!active}
              className={`col-start-1 row-start-1 grid items-center gap-x-10 pt-8 pb-24 md:min-h-[36rem] md:grid-cols-[1.1fr_1fr] md:pt-10 ${
                slide.dark ? "text-white" : "text-ink"
              } ${active ? "" : "pointer-events-none"}`}
            >
              <motion.div
                initial={false}
                animate={{ opacity: active ? 1 : 0, x: active ? 0 : offset }}
                transition={{ duration: active ? 0.7 : 0.3, delay: active ? 0.12 : 0, ease }}
                className="order-2 md:order-1"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl lg:leading-[1.2]">{slide.title}</h1>
                <p className="mt-4 max-w-xl text-lg lg:text-xl">{slide.text}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to={slide.primary.to}
                    className={`btn text-lg ${
                      slide.dark ? "bg-marigold text-ink hover:bg-white" : "bg-blood text-white hover:bg-blood-deep"
                    }`}
                  >
                    {slide.primary.label}
                  </Link>
                  <Link
                    to={slide.secondary.to}
                    className={`btn border-2 text-lg ${
                      slide.dark
                        ? "border-white/70 hover:bg-white hover:text-ink"
                        : "border-ink/70 hover:bg-ink hover:text-white"
                    }`}
                  >
                    {slide.secondary.label}
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={false}
                animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.86, x: active ? 0 : offset * 1.6 }}
                transition={{ duration: active ? 0.8 : 0.3, ease }}
                className="order-1 mx-auto mb-5 aspect-square w-full max-w-64 sm:max-w-80 md:order-2 md:mb-0 md:max-w-[31rem]"
              >
                {slide.image ? (
                  <img src={asset(slide.image)} alt="" draggable="false" className="h-full w-full rounded-3xl object-cover" />
                ) : (
                  <SlideArt name={slide.art} />
                )}
              </motion.div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-5">
        <div className="shell flex items-center gap-2">
          <button type="button" className={control} onClick={() => go(index - 1)} aria-label="আগের স্লাইড">
            <FaChevronLeft />
          </button>
          <button type="button" className={control} onClick={() => go(index + 1)} aria-label="পরের স্লাইড">
            <FaChevronRight />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              className={control}
              onClick={() => setStopped(!stopped)}
              aria-label={stopped ? "স্লাইড চালু করুন" : "স্লাইড থামান"}
            >
              {stopped ? <FaPlay /> : <FaPause />}
            </button>
          )}
          <div className="ml-2 flex">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`${toBn(i + 1)} নম্বর স্লাইড`}
                aria-current={i === index ? "true" : undefined}
                className="grid h-12 place-items-center px-1.5"
              >
                <motion.span
                  initial={false}
                  animate={{ width: i === index ? 36 : 12, opacity: i === index ? 1 : 0.5 }}
                  className={`block h-3 rounded-full ${current.dark ? "bg-white" : "bg-ink"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
