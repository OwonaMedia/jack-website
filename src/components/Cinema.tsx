"use client";

import { useEffect } from "react";

/**
 * Scroll cinema engine, ported from the Nova vanilla-JS draft:
 * one requestAnimationFrame loop with lerp smoothing drives
 * - [data-scroll] scrub elements (fly/diag/roll/pop typology, done at 0.55)
 * - the sticky hero (fade + visual scale), swap lines, zoom text, word reveal
 * - the fixed nav shrink; count-ups run via IntersectionObserver.
 * With prefers-reduced-motion nothing is animated: CSS forces every element
 * visible and this component only fills in the final count-up values.
 */
export function Cinema() {
  useEffect(() => {
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lang = document.documentElement.lang === "fr" ? "fr-FR" : "en-US";
    const fmt = (n: number) => new Intl.NumberFormat(lang).format(n);

    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (reduced) {
      counters.forEach((el) => {
        el.textContent = fmt(Number(el.dataset.count || 0));
      });
      return;
    }

    /* Count-up (Nova: IntersectionObserver, 1400 ms, ease-out cubic) */
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const target = Number(el.dataset.count || 0);
          const t0 = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const p = clamp01((now - t0) / dur);
            const ease = 1 - Math.pow(1 - p, 3);
            el.textContent = fmt(Math.round(target * ease));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          cio.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));

    const nav = document.getElementById("nova-nav");
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const heroFades = hero ? Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-fade]")) : [];
    const heroVisual = hero?.querySelector<HTMLElement>("[data-hero-visual]") ?? null;
    const swap = document.querySelector<HTMLElement>("[data-swap]");
    const swapLines = swap ? Array.from(swap.querySelectorAll<HTMLElement>("[data-swap-line]")) : [];
    const zoom = document.querySelector<HTMLElement>("[data-zoom]");
    const zoomTitle = zoom?.querySelector<HTMLElement>("[data-zoom-title]") ?? null;
    const zoomSub = zoom?.querySelector<HTMLElement>("[data-zoom-sub]") ?? null;
    const words = document.querySelector<HTMLElement>("[data-words]");
    const wordEls = words ? Array.from(words.querySelectorAll<HTMLElement>(".w")) : [];

    type Scrub = { el: HTMLElement; type: string; cur: number };
    const scrub: Scrub[] = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]")).map((el) => ({
      el,
      type: el.dataset.scroll || "",
      cur: 0,
    }));

    function applyScrub(el: HTMLElement, type: string, q: number) {
      const e = 1 - q;
      switch (type) {
        case "rise":
          el.style.transform = `translateY(${e * 70}px)`;
          break;
        case "drop":
          el.style.transform = `translateY(${e * -180}px)`;
          break;
        case "slide-l":
          el.style.transform = `translateX(${e * -90}px)`;
          break;
        case "slide-r":
          el.style.transform = `translateX(${e * 90}px)`;
          break;
        case "zoom":
          el.style.transform = `scale(${0.85 + q * 0.15})`;
          break;
        case "spin":
          el.style.transform = `rotate(${e * -10}deg) scale(${0.8 + q * 0.2})`;
          break;
        case "fly-l":
          el.style.transform = `translateX(${e * -38}vw) rotate(${e * -5}deg)`;
          break;
        case "fly-r":
          el.style.transform = `translateX(${e * 38}vw) rotate(${e * 5}deg)`;
          break;
        case "fly-up":
          el.style.transform = `translateY(${e * 32}vh) scale(${0.92 + q * 0.08})`;
          break;
        case "fly-down":
          el.style.transform = `translateY(${e * -32}vh) scale(${0.92 + q * 0.08})`;
          break;
        case "diag-tl":
          el.style.transform = `translate(${e * -28}vw, ${e * -16}vh)`;
          break;
        case "diag-tr":
          el.style.transform = `translate(${e * 28}vw, ${e * -16}vh)`;
          break;
        case "diag-bl":
          el.style.transform = `translate(${e * -28}vw, ${e * 16}vh)`;
          break;
        case "diag-br":
          el.style.transform = `translate(${e * 28}vw, ${e * 16}vh)`;
          break;
        case "roll-l":
          el.style.transform = `translateX(${e * -32}vw) rotate(${e * -22}deg)`;
          break;
        case "roll-r":
          el.style.transform = `translateX(${e * 32}vw) rotate(${e * 22}deg)`;
          break;
        case "pop":
          el.style.transform = `scale(${0.55 + q * 0.45})`;
          break;
        default:
          el.style.transform = `translateY(${e * 70}px)`;
      }
      el.style.opacity = String(q);
    }

    const absTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;
    const sectionP = (sec: HTMLElement) =>
      clamp01((window.scrollY - absTop(sec)) / Math.max(1, sec.offsetHeight - window.innerHeight));

    const cur = { scale: 1, fade: 0, swap: 0, zoom: 0, words: 0 };
    let raf = 0;

    function frame() {
      const vh = window.innerHeight;
      const y = window.scrollY;
      if (nav) nav.classList.toggle("is-scrolled", y > 40);

      if (hero) {
        const hp = clamp01(y / Math.max(1, hero.offsetHeight - vh));
        cur.scale = lerp(cur.scale, 1 + hp * 0.35, 0.08);
        cur.fade = lerp(cur.fade, hp, 0.08);
        if (heroVisual) {
          heroVisual.style.transform = `scale(${cur.scale}) translateY(${cur.fade * 60}px)`;
          heroVisual.style.opacity = String(1 - cur.fade * 0.25);
        }
        const ty = cur.fade * -70;
        heroFades.forEach((el) => {
          el.style.transform = `translateY(${ty}px)`;
          el.style.opacity = String(1 - cur.fade);
        });
      }

      if (swap && swapLines.length) {
        cur.swap = lerp(cur.swap, sectionP(swap), 0.1);
        swapLines.forEach((line, i) => {
          const s = i / swapLines.length;
          const en = (i + 1) / swapLines.length;
          const local = clamp01((cur.swap - s) / (en - s));
          const o = Math.min(clamp01(local * 4), 1 - clamp01((local - 0.75) * 4));
          line.style.opacity = String(o);
          line.style.transform = `translateY(${(1 - o) * 30}px)`;
        });
      }

      if (zoom && zoomTitle) {
        cur.zoom = lerp(cur.zoom, sectionP(zoom), 0.09);
        const zp = cur.zoom;
        zoomTitle.style.transform = `scale(${0.55 + zp * 0.8})`;
        zoomTitle.style.opacity = String(clamp01(zp * 3.2));
        if (zoomSub) {
          const zs = clamp01((zp - 0.5) / 0.5);
          zoomSub.style.opacity = String(zs);
          zoomSub.style.transform = `translateY(${(1 - zs) * 24}px)`;
        }
      }

      if (words && wordEls.length) {
        cur.words = lerp(cur.words, sectionP(words), 0.09);
        const wp = cur.words * wordEls.length;
        wordEls.forEach((w, i) => {
          w.style.opacity = String(0.13 + 0.87 * clamp01(wp - i));
        });
      }

      for (const s of scrub) {
        const b = s.el.getBoundingClientRect();
        let target: number;
        if (b.bottom < 0) target = 1;
        else if (b.top > vh) target = 0;
        else target = clamp01((vh - b.top) / (vh + b.height));
        s.cur = lerp(s.cur, target, 0.12);
        applyScrub(s.el, s.type, clamp01(s.cur / 0.55));
      }

      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      cio.disconnect();
    };
  }, []);

  return null;
}
