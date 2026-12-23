"use client";

import { ReactNode } from "react";
import { useInView } from "@/components/motion/useInView";
import s from "./ServiceScenes.module.css";

// The moving pictures on the Services page. They only move while they are on screen.
function Stage({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3, false);
  return (
    <div ref={ref} role="img" aria-label={label} className={`${s.stage} ${className} ${inView ? s.playing : ""}`}>
      {children}
    </div>
  );
}

function Loaf({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 220 180" className={className} aria-hidden>
      <defs>
        <radialGradient id="crust" cx="0.42" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#b9b9b9" />
          <stop offset="0.55" stopColor="#7d7d7d" />
          <stop offset="1" stopColor="#2e2e2e" />
        </radialGradient>
      </defs>
      <ellipse cx="112" cy="156" rx="94" ry="14" fill="#000" opacity="0.2" />
      <path d="M12 116C8 66 56 20 112 20s104 44 97 96c-4 32-42 42-98 42S15 148 12 116Z" fill="url(#crust)" />
      {/* Three cuts where the crust opened in the oven */}
      <g fill="#f1f1ef">
        <path d="M50 112c-4-28 10-56 34-70 5 24-4 54-24 74-4 3-9 1-10-4Z" />
        <path d="M94 118c-6-30 6-62 30-80 7 28 0 60-18 82-4 4-10 3-12-2Z" />
        <path d="M140 116c-5-26 3-50 20-66 11 22 9 48-6 68-4 4-12 4-14-2Z" />
      </g>
      <g fill="none" stroke="#5c5c5c" strokeWidth="2.5" strokeLinecap="round" opacity="0.55">
        <path d="M60 104c0-18 6-34 16-46M106 108c-2-22 4-42 14-56M150 106c-2-16 2-32 8-42" />
      </g>
    </svg>
  );
}

export function WebsiteScene() {
  return (
    <Stage className={s.site} label="A bakery's website changing from computer size to phone size">
      <div className={s.window}>
        <div className={s.page}>
          <div className={s.menu}>
            <span className={s.bold}>The Bakery</span>
            <span className={s.menuLinks}>
              <span>Bread</span>
              <span>Cakes</span>
              <span>Find us</span>
            </span>
            <span className={s.burger} />
          </div>
          <div className={s.pageBody}>
            <div>
              <div className={`${s.bold} ${s.pageTitle}`}>
                Still warm
                <br />
                at seven.
              </div>
              <span className={s.pageButton}>Order bread</span>
            </div>
            <Loaf className={s.pageLoaf} />
          </div>
        </div>
        <span className={s.handle}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </Stage>
  );
}

const orders = [
  { no: 23, item: "4 croissants", time: "Pick up 08:15" },
  { no: 22, item: "1 rye loaf", time: "Pick up 08:00" },
  { no: 21, item: "6 rolls", time: "Pick up 07:45" },
  { no: 20, item: "2 baguettes", time: "Pick up 07:30" },
];

export function WebAppScene() {
  return (
    <Stage className={s.board} label="A bakery's order list. A new order comes in and is marked ready">
      <div className={s.boardInner}>
        <div className={s.boardTop}>
          <div>
            <div className={s.quiet}>This morning</div>
            <div className={`${s.bold} ${s.boardTitle}`}>Orders</div>
          </div>
          <div className={s.taken}>
            <div className={s.quiet}>Paid</div>
            <div className={`${s.bold} ${s.roll}`}>
              <span>$86</span>
              <span>$98</span>
            </div>
          </div>
        </div>
        <div className={s.rows}>
          <div className={s.rowsMove}>
            <div className={`${s.row} ${s.rowNew}`}>
              <span>24</span>
              <span className={s.bold}>2 sourdough</span>
              <span className={s.rowTime}>Pick up 08:30</span>
              <span className={s.state}>
                <span className={s.stateBefore}>Baking</span>
                <span className={s.stateAfter}>Ready ✓</span>
              </span>
            </div>
            {orders.map((o) => (
              <div key={o.no} className={s.row}>
                <span className={s.quiet}>{o.no}</span>
                <span className={s.bold}>{o.item}</span>
                <span className={`${s.rowTime} ${s.quiet}`}>{o.time}</span>
                <span className={`${s.state} ${s.done}`}>Picked up</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  );
}

export function MobileAppScene() {
  return (
    <Stage className={s.phones} label="A customer orders bread on one phone, and the bakery gets the order on another">
      <div className={`${s.phone} ${s.phoneLeft}`}>
        <div className={s.screen}>
          <span className={s.island} />
          <div className={s.note}>
            <b>The Bakery</b>
            Your bread is ready.
          </div>
          <Loaf className={s.appLoaf} />
          <div className={`${s.bold} ${s.appName}`}>Sourdough</div>
          <div className={s.quiet}>$6, baked today</div>
          <div className={`${s.press} ${s.pressOrder}`}>
            <span className={s.orderOff}>Order</span>
            <span className={s.orderOn}>Ordered ✓</span>
          </div>
          <div className={s.more}>
            <div>
              <span>Rye loaf</span>
              <span>$5</span>
            </div>
            <div>
              <span>Croissant</span>
              <span>$3</span>
            </div>
          </div>
        </div>
      </div>
      <div className={`${s.phone} ${s.phoneRight}`}>
        <div className={s.screen}>
          <span className={s.camera} />
          <div className={`${s.bold} ${s.appName}`}>New orders</div>
          <div className={s.ticket}>
            <div className={`${s.bold} ${s.ticketName}`}>1 sourdough</div>
            <div className={s.quiet}>Pick up 08:30</div>
            <div className={`${s.press} ${s.pressReady}`}>
              <span className={s.readyOff}>Mark ready</span>
              <span className={s.readyOn}>Ready ✓</span>
            </div>
          </div>
          <div className={s.more}>
            <div className={s.quiet}>
              <span>4 croissants</span>
              <span>08:15</span>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}
