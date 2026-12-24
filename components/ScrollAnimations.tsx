"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

function animateCount(el: HTMLElement): void {
  if (el.dataset.counted === "1") return;
  const raw = el.textContent?.trim() ?? "";
  const match = raw.match(/^([^0-9]*)(\d+)(.*)$/);
  if (!match) return;

  el.dataset.counted = "1";
  const [, prefix, numStr, suffix] = match;
  const target = parseInt(numStr, 10);
  if (!Number.isFinite(target) || target <= 0) return;

  const duration = 1100;
  const start = performance.now();

  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = `${prefix}${current}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = raw;
    }
  };

  requestAnimationFrame(tick);
}

export default function ScrollAnimations() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    document.documentElement.classList.add("sis-anim-ready");

    // Lenis buttery-smooth inertia scrolling (inspired by iaire)
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const updateProgress = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    lenis.on("scroll", updateProgress);
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    // Smooth anchor navigation via Lenis
    const onAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector<HTMLElement>(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80 });
    };
    document.addEventListener("click", onAnchorClick);

    // Base vertical reveal targets (avoid stateful inner elements that re-render via React state)
    const upTargets = document.querySelectorAll<HTMLElement>(
      ".sis-page main > section:not(:first-child), .sis-page .how .tl, .sis-page .wy, .sis-page .guides .guide, .sis-page .final, .sis-page .box, .sis-page .u11, .sis-page .sec h2, .sis-page .sec .eyebrow, .sis-page .sec .rule"
    );
    upTargets.forEach((el) => el.classList.add("sis-reveal"));

    // Split-column directional reveals (About & FAQ)
    document
      .querySelectorAll<HTMLElement>(".sis-page .about-in > div:first-child, .sis-page .faq-left")
      .forEach((el) => el.classList.add("sis-reveal", "sis-from-left"));
    document
      .querySelectorAll<HTMLElement>(".sis-page .about-in > .about-img, .sis-page .faq-list")
      .forEach((el) => el.classList.add("sis-reveal", "sis-from-right"));

    // Stagger grid children
    document
      .querySelectorAll(".sis-page .why, .sis-page .guides, .sis-page .faq-list, .sis-page .sis-stats-bar")
      .forEach((group) => {
        const children = group.querySelectorAll<HTMLElement>(".sis-reveal, .MuiAccordion-root, .sis-stats-item");
        children.forEach((child, idx) => {
          child.classList.add("sis-reveal");
          child.style.setProperty("--sis-delay", `${Math.min(idx * 75, 420)}ms`);
        });
      });

    // Wave stagger on Cities chips
    document.querySelectorAll<HTMLElement>(".sis-page #cities .chip").forEach((chip, idx) => {
      chip.classList.add("sis-reveal");
      chip.style.setProperty("--sis-delay", `${Math.min((idx % 10) * 35, 320)}ms`);
    });

    const allReveal = document.querySelectorAll<HTMLElement>(".sis-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targetEl = entry.target as HTMLElement;
          targetEl.classList.add("is-in");
          targetEl.querySelectorAll<HTMLElement>(".hstats b, .wy .n, .stat-val").forEach(animateCount);
          if (targetEl.matches(".wy")) {
            targetEl.querySelectorAll<HTMLElement>(".n").forEach(animateCount);
          }
          if (targetEl.matches(".sis-stats-item")) {
            targetEl.querySelectorAll<HTMLElement>(".stat-val").forEach(animateCount);
          }
          observer.unobserve(targetEl);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    allReveal.forEach((el) => observer.observe(el));
    document.querySelectorAll<HTMLElement>(".sis-page .hero .hstats b").forEach(animateCount);

    // UnfoldXR-inspired cursor spotlight & subtle 3D card tilt on fine-pointer devices
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const interactiveCards = canHover
      ? document.querySelectorAll<HTMLElement>(".sis-page .wy, .sis-page .guide, .sis-page .rv-card")
      : [];

    const cleanups: Array<() => void> = [];
    interactiveCards.forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const rx = ((y - 50) / 50) * -3.5;
        const ry = ((x - 50) / 50) * 3.5;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
        card.style.transform = `perspective(900px) translateY(-5px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      };
      const onLeave = () => {
        card.style.transform = "";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("scroll", updateProgress);
      cleanups.forEach((fn) => fn());
      lenis.destroy();
      observer.disconnect();
    };
  }, []);

  return <div ref={progressRef} className="sis-progress" aria-hidden="true" />;
}
