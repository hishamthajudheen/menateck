"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const LOOP_SECONDS = 45; // time for the list to pass once at the resting speed
const SETTLE = 2.2; // per second: how fast a swipe's extra speed eases back to the resting speed
const MAX_SPEED = 4000; // px/s
const MORPH_MS = 650;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const clamp = (n: number) => Math.max(-MAX_SPEED, Math.min(MAX_SPEED, n));

// shortcut: four copies cover viewports up to about 3x one list width (roughly 4400px); add copies for wider screens.
export default function Marquee({ heading, items }: { heading: React.ReactNode; items: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const groups = useRef<(HTMLUListElement | null)[]>([]);
  // Animation state lives in a ref: it changes every frame and must not re-render.
  const s = useRef({ x: 0, v: 0, drag: false, hover: false, list: false, visible: true, lastX: 0, lastT: 0, raf: 0, kick: () => {} });
  // list = paused: the strip collapses into one plain, wrapping list with no repeats.
  const [list, setList] = useState(false);

  useEffect(() => {
    const el = track.current!;
    const host = area.current!;
    const st = s.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Hold the element itself: React clears groups.current before this effect's cleanup runs, and a ResizeObserver
    // can still deliver one last "removed" event in between, which used to read null.offsetWidth.
    const first = groups.current[0];
    if (!first) return;
    const measure = () => (first.isConnected ? first.offsetWidth : 0);
    let width = measure() || 1;
    let prev = 0;

    const frame = (now: number) => {
      st.raf = 0;
      if (reduce.matches) {
        el.style.transform = "";
        return;
      }
      if (st.list) return; // toggle() owns the layout while collapsed
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      if (!st.drag) {
        // Speed eases toward the resting speed (or zero when hovered), so a swipe's burst fades out smoothly.
        const rest = st.hover ? 0 : -width / LOOP_SECONDS;
        st.v += (rest - st.v) * (1 - Math.exp(-dt * SETTLE));
        st.x += st.v * dt;
      }
      st.x = ((st.x % width) - width) % width; // wrap into (-width, 0]; the copies make the jump invisible
      el.style.transform = `translate3d(${st.x}px,0,0)`;
      if (st.visible) st.raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (st.raf || !st.visible || st.list) return;
      width = measure() || width; // re-measure: the group is a different width while collapsed
      prev = performance.now();
      st.raf = requestAnimationFrame(frame);
    };
    st.kick = start;

    // Stop animating while off screen.
    const io = new IntersectionObserver(([entry]) => {
      st.visible = entry.isIntersecting;
      if (st.visible) start();
    });
    io.observe(host);
    const ro = new ResizeObserver(() => {
      const w = measure();
      if (!st.list && w) width = w; // 0 means the strip was removed; keep the last good width
    });
    ro.observe(first);
    reduce.addEventListener("change", start);

    // Trackpad / shift-wheel sideways scrolling moves the strip; plain vertical wheel still scrolls the page.
    const onWheel = (e: WheelEvent) => {
      if (reduce.matches || st.list || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      st.x -= e.deltaX;
    };
    host.addEventListener("wheel", onWheel, { passive: false });
    start();

    return () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
      io.disconnect();
      ro.disconnect();
      reduce.removeEventListener("change", start);
      host.removeEventListener("wheel", onWheel);
    };
  }, []);

  const st = s.current;

  // Collapse to a list, or expand back to the strip. FLIP: measure every pill, switch the layout, then
  // glide each pill from where it was to where it is now. Interruptible: a second press measures mid-flight.
  const toggle = () => {
    const el = track.current!;
    const host = area.current!;
    const next = !st.list;
    const copies = groups.current.filter((g): g is HTMLUListElement => !!g).map((g) => [...g.children] as HTMLElement[]);
    const rects = () => copies.map((c) => c.map((li) => li.getBoundingClientRect()));
    const before = rects();
    const h0 = host.offsetHeight;
    copies.flat().forEach((li) => li.getAnimations().forEach((a) => a.cancel()));
    host.getAnimations().forEach((a) => a.cancel());

    st.list = next;
    st.v = 0;
    st.drag = false;
    flushSync(() => setList(next));
    el.style.transform = next ? "none" : `translate3d(${st.x}px,0,0)`;
    const after = rects();
    const h1 = host.offsetHeight;

    // For each item, use the copy whose pill is nearest the other layout's pill, so the pills on screen
    // are the ones that move.
    const nearest = (all: DOMRect[][], i: number, x: number) =>
      all.reduce((best, c, k) => (Math.abs(c[i].left - x) < Math.abs(all[best][i].left - x) ? k : best), 0);
    const fly = (li: HTMLElement, from: DOMRect, to: DOMRect, i: number) =>
      li.animate(
        [{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: "none" }],
        { duration: MORPH_MS, delay: i * 35, easing: EASE, fill: "backwards" },
      );
    const moved = new Set<HTMLElement>();
    items.forEach((_, i) => {
      if (next) {
        fly(copies[0][i], before[nearest(before, i, after[0][i].left)][i], after[0][i], i);
        moved.add(copies[0][i]);
      } else {
        const c = nearest(after, i, before[0][i].left);
        fly(copies[c][i], before[0][i], after[c][i], i);
        moved.add(copies[c][i]);
      }
    });
    if (!next) {
      // Pills that did not come from the list simply ease in.
      copies.flat().forEach((li) => {
        if (!moved.has(li)) li.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 150, easing: "ease-out", fill: "backwards" });
      });
      st.kick();
    }
    if (h0 !== h1) host.animate({ height: [`${h0}px`, `${h1}px`] }, { duration: MORPH_MS, easing: EASE });
  };

  const down = (e: React.PointerEvent) => {
    if (st.list || (e.pointerType === "mouse" && e.button !== 0)) return;
    st.drag = true;
    st.v = 0;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!st.drag) return;
    const dx = e.clientX - st.lastX;
    const dt = (e.timeStamp - st.lastT) / 1000;
    st.x += dx;
    if (dt > 0) st.v = clamp(st.v * 0.5 + (dx / dt) * 0.5); // smoothed finger speed, kept for the release
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
  };
  const up = (e: React.PointerEvent) => {
    if (!st.drag) return;
    st.drag = false;
    if (e.timeStamp - st.lastT > 100) st.v = 0; // finger rested before lifting: no fling
  };

  return (
    <section className="overflow-hidden py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5">
        {heading}
        <button
          type="button"
          aria-pressed={list}
          onClick={toggle}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-maroon transition-colors duration-200 hover:bg-sun motion-reduce:hidden"
        >
          <span className="sr-only">Pause scrolling and show as a list</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {list ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
          </svg>
        </button>
      </div>
      {/* Full-bleed strip. Drag or swipe it; a quick swipe speeds it up and it eases back. touch-pan-y keeps
          vertical page scroll. Paused, it becomes a single wrapping list. */}
      <div
        ref={area}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={(e) => e.pointerType === "mouse" && (st.hover = true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && (st.hover = false)}
        className={`mt-10 touch-pan-y overflow-hidden motion-reduce:cursor-auto ${list ? "" : "cursor-grab select-none active:cursor-grabbing"}`}
      >
        <div
          ref={track}
          className={`flex will-change-transform motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:max-w-6xl motion-reduce:px-5 ${list ? "mx-auto w-auto max-w-6xl px-5" : "w-max"}`}
        >
          {[0, 1, 2, 3].map((copy) => (
            <ul
              key={copy}
              ref={(node) => {
                groups.current[copy] = node;
              }}
              aria-hidden={copy > 0 || undefined}
              className={`flex gap-3 motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:pe-0 ${
                copy > 0 ? "motion-reduce:hidden" : ""
              } ${list ? (copy > 0 ? "hidden" : "min-w-0 flex-wrap") : "shrink-0 pe-3"}`}
            >
              {items.map((name) => (
                <li key={name} className="whitespace-nowrap rounded-full border-2 border-maroon px-8 py-4 text-lg font-bold md:text-xl">
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
