"use client";

import Image from "next/image";
import Link from "next/link";
import { CSSProperties, useEffect, useRef, useState } from "react";
import ProjectLinks from "@/components/ProjectLinks";
import { laptopProjects, projectOrder, projects } from "@/lib/data";
import type { LaptopScene } from "./scene";
import { LENGTH, clamp, startOf, visibility } from "./timeline";

const items = laptopProjects.flatMap((l) => {
  const project = projects.find((p) => p.slug === l.slug);
  return project ? [{ ...l, project }] : [];
});

const nameSize = ([phone, wide]: number[]) => ({ "--fit-phone": phone, "--fit-wide": wide }) as CSSProperties;

function has3D() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

// One laptop that opens as you scroll, shows each project on its screen, then closes.
// All the words are normal HTML. The 3D loads after the page and never holds it up.
export default function LaptopStory() {
  const track = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const names = useRef<(HTMLElement | null)[]>([]);
  const copies = useRef<(HTMLElement | null)[]>([]);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canDraw = has3D();
    const check = () => setFlat(motion.matches || !canDraw);
    check();
    motion.addEventListener("change", check);
    return () => motion.removeEventListener("change", check);
  }, []);

  useEffect(() => {
    const el = track.current;
    const box = holder.current;
    if (flat || !el || !box) return;

    let scene: LaptopScene | null = null;
    let gone = false;
    let frame = 0;
    let last = 0;
    let now = -1;

    const target = () => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / (r.height - box.clientHeight)) * LENGTH;
    };

    const paintWords = (t: number) => {
      for (let i = 0; i <= items.length; i++) {
        const v = visibility(i, t);
        const drift = i === 0 ? t * -4 : (startOf(i - 1) + 0.45 - t) * 5;
        const name = names.current[i];
        const copy = copies.current[i];
        if (name) {
          name.style.opacity = v.toFixed(3);
          name.style.transform = `translate3d(0, ${drift.toFixed(2)}svh, 0)`;
        }
        if (copy) {
          copy.style.opacity = v.toFixed(3);
          copy.style.transform = `translate3d(0, ${((1 - v) * 18).toFixed(1)}px, 0)`;
          copy.classList.toggle("is-on", v > 0.5);
        }
      }
    };

    const tick = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      const to = target();
      const before = now;
      now = now < 0 ? to : now + (to - now) * (1 - Math.exp(-dt * 9));
      if (Math.abs(to - now) < 0.0005) now = to;
      if (now !== before) paintWords(now);
      scene?.frame(now, dt);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // Only work while the section is on screen. The browser pauses this by itself in a hidden tab.
    const seen = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "20% 0px" });
    seen.observe(el);
    paintWords(target());

    const load = async () => {
      try {
        const { createLaptop } = await import("./scene");
        if (gone) return;
        const made = await createLaptop(box, items.map((i) => i.screen));
        if (gone) return made.dispose();
        scene = made;
        scene.frame(now < 0 ? target() : now, 0);
        box.classList.add("is-ready");
      } catch {
        if (!gone) setFlat(true);
      }
    };
    // Let the page finish first.
    let timer = 0;
    const later = () => {
      timer = window.setTimeout(load, 300);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });

    return () => {
      gone = true;
      stop();
      clearTimeout(timer);
      window.removeEventListener("load", later);
      seen.disconnect();
      box.classList.remove("is-ready");
      scene?.dispose();
    };
  }, [flat]);

  // Someone moving with the Tab key lands on a link: scroll to the project it belongs to.
  const goTo = (i: number) => {
    const el = track.current;
    if (flat || !el || copies.current[i]?.classList.contains("is-on")) return;
    const r = el.getBoundingClientRect();
    const t = i === 0 ? 0 : startOf(i - 1) + 0.45;
    window.scrollTo({ top: window.scrollY + r.top + (t / LENGTH) * (r.height - window.innerHeight) });
  };

  const hidden = (i: number) => (i === 0 ? undefined : { opacity: 0 });

  return (
    <section className={`relative bg-black border-t border-white/10 ${flat ? "laptop-flat" : ""}`}>
      <noscript>
        <style>{`.laptop-track,.laptop-stage{height:auto!important;position:static!important}.laptop-name,.laptop-copy{position:static!important;opacity:1!important;width:auto!important;padding:1rem 1.5rem}.laptop-copy a{pointer-events:auto!important}.laptop-canvas{display:none}`}</style>
      </noscript>
      <div ref={track} className="laptop-track" style={{ "--laptop-screens": LENGTH + 1 } as CSSProperties}>
        <div className="laptop-stage">
          <div ref={holder} className="laptop-canvas" aria-hidden />

          <h2
            ref={(n) => {
              names.current[0] = n;
            }}
            className="laptop-name"
            style={nameSize([32, 24])}
          >
            Work
          </h2>
          <div
            ref={(n) => {
              copies.current[0] = n;
            }}
            className="laptop-copy is-on"
            onFocus={() => goTo(0)}
          >
            <Link href="/projects" className="draw-link inline-block text-sm font-semibold text-white pb-0.5">
              See all {projectOrder.length} projects →
            </Link>
          </div>

          {items.map(({ project: p, screen, name, size }, i) => (
            <article key={p.slug}>
              <h3
                ref={(n) => {
                  names.current[i + 1] = n;
                }}
                className="laptop-name"
                style={{ ...nameSize(size), ...hidden(i + 1) }}
              >
                {name.map((line, k) => (
                  <span key={line}>{k ? ` ${line}` : line}</span>
                ))}
              </h3>
              {flat && (
                <Image src={screen} alt={`${p.title} on screen`} width={1440} height={900} className="laptop-flat-image" />
              )}
              <div
                ref={(n) => {
                  copies.current[i + 1] = n;
                }}
                className="laptop-copy"
                style={hidden(i + 1)}
                onFocus={() => goTo(i + 1)}
              >
                <p className="text-xs text-grey-2">{p.category}</p>
                <p className="laptop-summary mt-3 text-neutral-400">{p.summary}</p>
                <p className="mt-4 text-sm text-neutral-500 hidden md:block">{p.techStack.slice(0, 4).join("  /  ")}</p>
                <ProjectLinks project={p} className="mt-5 md:mt-7" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
