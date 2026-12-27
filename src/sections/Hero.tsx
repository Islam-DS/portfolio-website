"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealText } from "@/components/effects/RevealText";
import { CountUpNumber } from "@/components/effects/CountUpNumber";
import { Magnetic } from "@/components/ui/Magnetic";
import { fadeInUp, viewportOnce } from "@/lib/motion";
import { siteConfig } from "@/data/site";
import { publications } from "@/data/publications";
import { BookOpen, Download, Mail } from "lucide-react";

export function Hero() {
  const [artworkFailed, setArtworkFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const zoomGroupRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const leftMetaRef = useRef<HTMLDivElement>(null);
  const rightMetaRef = useRef<HTMLDivElement>(null);

  const activeSrc = !artworkFailed ? "/images/hero-artwork.png" : !photoFailed ? "/images/mahbubul.png" : null;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const imageWrap = imageWrapRef.current;
    const zoomGroup = zoomGroupRef.current;
    const leftMeta = leftMetaRef.current;
    const rightMeta = rightMetaRef.current;
    if (!imageWrap || !zoomGroup || !leftMeta || !rightMeta) return;

    if (reducedMotion) {
      gsap.set([imageWrap, leftMeta, rightMeta], { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, y: 0 });
      return;
    }

    gsap.set(imageWrap, { clipPath: "inset(0% 0% 0% 100%)" });
    gsap.set(zoomGroup, { scale: 1.25 });
    gsap.set([leftMeta, rightMeta], { opacity: 0, y: 16 });

    const tl = gsap.timeline({ delay: 0.9, defaults: { ease: "power4.out" } });
    tl.to(imageWrap, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 })
      .to(zoomGroup, { scale: 1, duration: 1.8, ease: "power3.out" }, "<")
      .to([leftMeta, rightMeta], { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 }, "-=0.6");

    // Scroll-linked depth: the image drifts at a different rate while the
    // hero is in view — the only motion tied to scroll position itself.
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
      onUpdate: (self) => {
        gsap.set(imageWrap, { yPercent: self.progress * 12 });
      },
    });

    return () => {
      tl.kill();
      st.kill();
    };
  }, []);

  // Depth-layered parallax: the card tilts as a whole while the background
  // echo, main image, and clipped subject strip drift at three different
  // rates — the mismatch is what reads as real depth rather than a flat tilt.
  useEffect(() => {
    const el = imageWrapRef.current;
    const bg = bgLayerRef.current;
    const mid = midLayerRef.current;
    const fg = fgLayerRef.current;
    if (!el || !bg || !mid || !fg) return;
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    gsap.set(el, { transformPerspective: 1000 });
    const setRotateX = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
    const setRotateY = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
    const setBgX = gsap.quickTo(bg, "x", { duration: 0.8, ease: "power3.out" });
    const setBgY = gsap.quickTo(bg, "y", { duration: 0.8, ease: "power3.out" });
    const setFgX = gsap.quickTo(fg, "x", { duration: 0.35, ease: "power3.out" });
    const setFgY = gsap.quickTo(fg, "y", { duration: 0.35, ease: "power3.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      setRotateY(relX * 6);
      setRotateX(relY * -6);
      setBgX(relX * -16);
      setBgY(relY * -16);
      setFgX(relX * 24);
      setFgY(relY * 24);
    };
    const handleLeave = () => {
      setRotateX(0);
      setRotateY(0);
      setBgX(0);
      setBgY(0);
      setFgX(0);
      setFgY(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section id="top" ref={sectionRef} className="relative overflow-hidden pt-40 pb-20 lg:pt-48">
      {/* Giant, very faint monogram watermark — the same oversized-letterform
          technique used in Education (institution initial) and Publications
          (year numeral), reused here so Hero reads as part of the same
          premium editorial system rather than a separate, plainer opener. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 flex h-[640px] select-none items-center justify-center overflow-hidden md:h-[760px] lg:h-[860px]"
      >
        <span className="font-display text-[24vw] font-bold leading-none tracking-tighter text-cinema-gold/[0.08]">
          MI
        </span>
      </span>

      <div className="cinema-container-full relative z-10 text-center">
        <RevealText
          as="p"
          text="Kazakhstan Government Scholar · Data Science Research"
          className="section-label block justify-center"
          splitBy="word"
          trigger="manual"
          delay={0.3}
        />

        <div className="mt-8">
          <RevealText
            as="h1"
            text={siteConfig.name}
            splitBy="char"
            trigger="manual"
            delay={0.55}
            className="block font-display text-display-md font-bold tracking-tight text-cinema-text md:text-display-lg"
          />
        </div>
      </div>

      <div className="cinema-container-full relative z-10 mt-16 lg:mt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-6">
          <div ref={leftMetaRef} className="order-2 lg:order-1 lg:col-span-4">
            <p className="font-display text-[40.5px] font-bold leading-none tracking-tight text-cinema-text md:text-[48.6px] lg:text-[64.8px]">
              researcher
            </p>
            <p className="mt-5 max-w-md text-body-lg leading-snug text-cinema-muted">
              Data has stories in it, and I enjoy digging them out with a bit
              of maths. Then I check that the story is actually true.
            </p>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-4">
            <div
              ref={imageWrapRef}
              className="relative mx-auto aspect-[16/13] w-full max-w-xl overflow-hidden lg:max-w-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              {activeSrc ? (
                <div ref={zoomGroupRef} className="absolute inset-0">
                  <div ref={bgLayerRef} className="absolute -inset-6">
                    <Image
                      src={activeSrc}
                      alt=""
                      fill
                      aria-hidden
                      className="scale-110 object-cover object-top opacity-60 blur-[3px] saturate-[0.7]"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  <div ref={midLayerRef} className="absolute inset-0">
                    <Image
                      src={activeSrc}
                      alt={`${siteConfig.name}, portrait`}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      onError={() => (artworkFailed ? setPhotoFailed(true) : setArtworkFailed(true))}
                    />
                  </div>

                  <div
                    ref={fgLayerRef}
                    className="pointer-events-none absolute inset-0 [clip-path:inset(0_22%_0_28%)] drop-shadow-[0_20px_44px_rgba(16,15,11,0.28)]"
                  >
                    <Image
                      src={activeSrc}
                      alt=""
                      fill
                      aria-hidden
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex h-full min-h-[420px] items-center justify-center bg-cinema-deep">
                  <span className="font-display text-[97.2px] font-bold text-black/10">MI</span>
                </div>
              )}
            </div>
          </div>

          <div ref={rightMetaRef} className="order-3 lg:col-span-4 lg:text-right">
            <p className="font-display text-[40.5px] font-bold leading-none tracking-tight text-cinema-text md:text-[48.6px] lg:text-[64.8px]">
              data scientist
            </p>
            <p className="mt-5 max-w-md text-body-lg leading-snug text-cinema-muted lg:ml-auto">
              BSc Data Science at Al-Farabi Kazakh National University,
              graduating June 2027.
            </p>
          </div>
        </div>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeInUp}
        className="cinema-container-full relative z-10 mt-16 lg:mt-20"
      >
        <div className="flex flex-col items-center gap-10 border-t border-black/10 pt-10 lg:flex-row lg:justify-between">
          <div className="flex flex-wrap justify-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${siteConfig.email}`}
                data-cursor
                className="inline-flex items-center gap-2.5 rounded-full bg-cinema-ink px-6 py-3 text-[20px] font-semibold text-white transition-colors hover:bg-cinema-blue"
              >
                <Mail className="h-5 w-5" />
                Email me
              </a>
            </Magnetic>
            {siteConfig.cv && (
              <a
                href={siteConfig.cv}
                download
                data-cursor
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-cinema-ink px-6 py-2.5 text-[20px] font-semibold text-cinema-ink transition-colors hover:bg-cinema-ink hover:text-white"
              >
                <Download className="h-5 w-5" />
                Download CV
              </a>
            )}
            <a
              href={siteConfig.scholar}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="inline-flex items-center gap-2.5 rounded-full border border-black/20 px-6 py-3 text-[20px] font-medium text-cinema-text transition-colors hover:border-cinema-ink"
            >
              <BookOpen className="h-5 w-5" />
              Google Scholar
            </a>
            <a
              href="#publications"
              data-cursor
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-6 py-3 text-[20px] font-medium text-cinema-text transition-colors hover:border-cinema-ink"
            >
              Publications ↓
            </a>
          </div>

          <div className="flex items-center gap-10">
            <div>
              <CountUpNumber value={publications.length} className="font-display text-[40.5px] font-bold text-cinema-text" />
              <p className="mt-1 text-[21.6px] text-cinema-muted">Publications</p>
            </div>
            <div>
              <p className="font-display text-[40.5px] font-bold text-cinema-text">3.85</p>
              <p className="mt-1 text-[21.6px] text-cinema-muted">GPA / 4.00</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="cinema-container-full relative z-10">
        <div className="flex items-center justify-center gap-3 border-t border-black/10 py-8 text-[21.6px] text-cinema-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-cinema-blue" />
          Currently: Research Assistant, Artificial Intelligence &amp; Robotics Laboratory
        </div>
      </div>
    </section>
  );
}
