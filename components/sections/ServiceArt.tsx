"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import s from "./ServiceArt.module.css";

// Three animated scenes, drawn for this page. Each one tells one story.
// The cards crop to 4:3 on phones, so everything important sits between y = 85 and y = 515.

const vars = (values: Record<string, string>) => values as CSSProperties;
const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

function Scene({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);

  // Rest while the card is off screen.
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const observer = new IntersectionObserver(([entry]) => {
      svg.classList.toggle(s.paused, !entry.isIntersecting);
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} className={s.art} viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Glow({ id, color }: { id: string; color: string }) {
  return (
    <radialGradient id={id}>
      <stop offset="0" stopColor={color} stopOpacity="0.85" />
      <stop offset="0.45" stopColor={color} stopOpacity="0.3" />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  );
}

function Fade({ id, from, to, x2 = 0, y2 = 1 }: { id: string; from: string; to: string; x2?: number; y2?: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      <stop stopColor={from} />
      <stop offset="1" stopColor={to} />
    </linearGradient>
  );
}

/** Soft coloured light falling on one side of a face. */
function SideLight({ id, color }: { id: string; color: string }) {
  return (
    <linearGradient id={id}>
      <stop offset="0.45" stopColor={color} stopOpacity="0" />
      <stop offset="1" stopColor={color} stopOpacity="0.62" />
    </linearGradient>
  );
}

const HEAD = "M-53 -18C-53 -76 53 -76 53 -18C53 34 31 69 0 69C-31 69 -53 34 -53 -18Z";

/** Websites: the owner sleeps, the website stays open and the messages come in. */
export function WebsitesArt() {
  const bulbs = ["#ffd25e", "#ff5fa8", "#43e6d4", "#ff9a3c", "#b18cff", "#ffd25e", "#ff5fa8", "#43e6d4"];
  return (
    <Scene label="A shop owner asleep in bed, smiling, while their website stays open on a laptop and new messages come in">
      <defs>
        <Fade id="w-wall" from="#1b0c47" to="#59218f" />
        <Fade id="w-sky" from="#0c1a5c" to="#3f4fd0" />
        <Fade id="w-quilt" from="#ff6a5c" to="#d92f86" x2={1} />
        <Fade id="w-pillow" from="#fff3e4" to="#c9b0f5" x2={1} />
        <Fade id="w-page" from="#ff8a3d" to="#ff4f93" x2={1} />
        <Glow id="w-pink" color="#ff5fb0" />
        <SideLight id="w-light" color="#ff8f86" />
        <Glow id="w-moon" color="#ffe9a8" />
        <clipPath id="w-window"><rect x="48" y="104" width="190" height="178" rx="16" /></clipPath>
        <clipPath id="w-head"><path d={HEAD} /></clipPath>
        <clipPath id="w-screen"><rect x="331" y="208" width="238" height="160" rx="8" /></clipPath>
        <clipPath id="w-quiltclip"><path d="M4 600V484C4 458 28 450 60 450C120 445 230 445 292 450C326 452 344 460 344 486V600Z" /></clipPath>
      </defs>

      <rect width="600" height="600" fill="url(#w-wall)" />

      {/* Window and moon */}
      <g clipPath="url(#w-window)">
        <rect x="48" y="104" width="190" height="178" fill="url(#w-sky)" />
        <circle className={s.glow} cx="98" cy="158" r="70" fill="url(#w-moon)" />
        <circle cx="98" cy="158" r="25" fill="#fff0bd" />
        <circle cx="90" cy="152" r="5" fill="#f3d98f" /><circle cx="105" cy="166" r="7" fill="#f3d98f" />
        {[[170, 132, 2.6], [208, 160, 2], [150, 190, 1.8], [190, 214, 2.4], [66, 212, 2]].map(([x, y, r], i) => (
          <circle key={x} className={s.twinkle} style={delay(-i * 0.8)} cx={x} cy={y} r={r} fill="#fff" />
        ))}
        <path d="M40 290V256H70V238H98V262H122V226H152V256H178V242H206V264H246V290Z" fill="#1a1260" />
        <path d="M80 248h7v7h-7zM131 236h7v7h-7zM131 250h7v7h-7zM188 252h7v7h-7z" fill="#ffd25e" />
      </g>
      <rect x="48" y="104" width="190" height="178" rx="16" fill="none" stroke="#8b5ce0" strokeWidth="9" />
      <path d="M143 104V282" stroke="#8b5ce0" strokeWidth="6" />

      {/* Fairy lights */}
      <path d="M-6 66C40 96 110 96 150 70C200 98 270 98 310 70C360 98 430 98 470 70C510 94 570 94 606 66" fill="none" stroke="#6a3fb0" strokeWidth="2.5" />
      {bulbs.map((color, i) => {
        const [x, y] = [[36, 84], [104, 86], [194, 85], [266, 85], [354, 85], [426, 85], [504, 83], [566, 82]][i];
        return (
          <g key={x} className={s.twinkle} style={delay(-i * 0.9)}>
            <circle cx={x} cy={y + 9} r="17" fill={color} opacity="0.22" />
            <circle cx={x} cy={y + 9} r="6.5" fill={color} />
          </g>
        );
      })}

      {/* Laptop, which is also the shop */}
      <ellipse className={s.glow} cx="450" cy="300" rx="215" ry="205" fill="url(#w-pink)" />
      <path d="M372 414H546V600H372Z" fill="#35146b" /><path d="M356 404H562a8 8 0 0 1 8 8v12H348v-12a8 8 0 0 1 8-8Z" fill="#7a41c9" />
      <rect x="392" y="446" width="134" height="58" rx="8" fill="#4a1f8d" /><circle cx="459" cy="475" r="6" fill="#ffd25e" />
      <rect x="321" y="198" width="258" height="180" rx="15" fill="#160a30" />
      <path d="M303 380H597L586 398a8 8 0 0 1-7 4H321a8 8 0 0 1-7-4Z" fill="#cbb6f5" /><path d="M303 380H597L594 386H306Z" fill="#efe6ff" />
      <g clipPath="url(#w-screen)">
        <rect x="331" y="208" width="238" height="160" fill="#fff6ec" />
        <rect x="331" y="208" width="238" height="22" fill="#2c1458" />
        <circle cx="344" cy="219" r="3.6" fill="#ff5f6d" /><circle cx="355" cy="219" r="3.6" fill="#ffd25e" /><circle cx="366" cy="219" r="3.6" fill="#43e6b0" />
        <rect x="380" y="213" width="150" height="12" rx="6" fill="#4b2b86" />
        {/* Awning */}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${331 + i * 29.75} 230h29.75v20a14.87 13 0 0 1-29.75 0Z`} fill={i % 2 ? "#fff" : "#ff4f7f"} />
        ))}
        <rect x="343" y="272" width="104" height="13" rx="6.5" fill="#2c1458" />
        <rect x="343" y="292" width="84" height="8" rx="4" fill="#c9b4e0" /><rect x="343" y="305" width="94" height="8" rx="4" fill="#c9b4e0" />
        <rect x="343" y="325" width="70" height="25" rx="12.5" fill="#ff4f7f" /><rect x="358" y="334" width="40" height="7" rx="3.5" fill="#fff" />
        <rect x="462" y="272" width="94" height="84" rx="12" fill="url(#w-page)" />
        {/* A cake with a cherry */}
        <path d="M480 336h58l-5 10h-48Z" fill="#fff" /><path d="M485 312q24-14 48 0v24h-48Z" fill="#fff0c9" /><path d="M485 312q24-14 48 0v7q-6 8-12 0-6 8-12 0-6 8-12 0-6 8-12 0Z" fill="#8c2f6e" /><circle cx="509" cy="299" r="7" fill="#e5203f" />
      </g>

      {/* Neon sign */}
      <g className={s.glow}>
        <rect x="376" y="136" width="148" height="48" rx="24" fill="#2a0f55" stroke="#43f0dc" strokeWidth="5" />
        <rect x="370" y="130" width="160" height="60" rx="30" fill="none" stroke="#43f0dc" strokeWidth="8" opacity="0.18" />
        <text x="450" y="169" textAnchor="middle" fontSize="25" fontWeight="800" letterSpacing="5" fill="#d9fffa">OPEN</text>
      </g>

      {/* Bed and owner */}
      <path d="M-6 600V372C-6 318 40 300 170 300S352 318 352 372V600Z" fill="#7b2fbe" />
      <path d="M14 600V378C14 336 56 320 170 320S332 336 332 378V600Z" fill="#9443d6" />
      <path d="M44 372C44 346 72 344 174 344S300 346 300 372V424C300 452 270 456 172 456S44 452 44 424Z" fill="url(#w-pillow)" />
      <g className={s.breathe}>
        <g transform="translate(170 380) rotate(8)">
          <path d="M-66 -10C-76 -74 -34 -98 4 -94C48 -94 76 -62 66 -6C70 24 62 50 50 60L-50 60C-64 50 -70 16 -66 -10Z" fill="#1d0f2b" />
          <ellipse cx="-52" cy="8" rx="9" ry="13" fill="#8d4a30" /><ellipse cx="52" cy="8" rx="9" ry="13" fill="#c2714a" />
          <path d={HEAD} fill="#a65c3b" />
          <g clipPath="url(#w-head)">
            <rect x="-54" y="-80" width="108" height="150" fill="url(#w-light)" />
            <path d="M-60 -10C-52 -48 -24 -52 0 -47C26 -53 50 -44 60 -8V-90H-60Z" fill="#1d0f2b" />
            <ellipse cx="-29" cy="25" rx="12" ry="8" fill="#ff5f7a" opacity="0.4" /><ellipse cx="31" cy="25" rx="12" ry="8" fill="#ff5f7a" opacity="0.5" />
          </g>
          {/* Sleep bonnet band */}
          <path d="M-57 -26C-34 -52 34 -52 57 -26L55 -42C34 -68 -34 -68 -55 -42Z" fill="#43d9cf" />
          <path d="M-55 -42C-70 -100 -30 -118 2 -116C40 -118 70 -96 55 -42C34 -68 -34 -68 -55 -42Z" fill="#23b0b8" />
          <path d="M-30 -96q8 12 4 26M2 -104q3 14 0 32M32 -96q-4 12-2 26" fill="none" stroke="#5fe8df" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <g fill="none" stroke="#2b1220" strokeLinecap="round" strokeWidth="4">
            <path d="M-33 5q11 10 22 0" /><path d="M12 5q11 10 22 0" />
            <path d="M-34 -14q10-7 21-3M13 -17q11-4 21 3" strokeWidth="4.5" />
          </g>
          <path d="M-2 10q-7 13 5 14" fill="none" stroke="#7b3b27" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M-15 38q16 14 32 -1" fill="none" stroke="#5e1a2c" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      </g>
      <g className={s.breathe}>
        <g clipPath="url(#w-quiltclip)">
          <rect y="425" width="350" height="180" fill="url(#w-quilt)" />
          {[0, 1, 2, 3, 4, 5].flatMap((c) => [0, 1, 2].map((r) => (
            <path key={`${c}-${r}`} transform={`translate(${34 + c * 58} ${512 + r * 50})`} d="M0 -13L4 -4L13 0L4 4L0 13L-4 4L-13 0L-4 -4Z" fill="#ffd25e" opacity={(c + r) % 2 ? 0.95 : 0.35} />
          )))}
          <path d="M0 425H350V484Q260 498 174 488T0 492Z" fill="#fff0e2" /><path d="M0 492Q88 478 174 488T350 484V492Q260 508 174 496T0 500Z" fill="#a81f6b" opacity="0.35" />
        </g>
        {/* Hands on the blanket */}
        <ellipse cx="124" cy="470" rx="21" ry="13" fill="#a65c3b" transform="rotate(-8 124 470)" /><ellipse cx="214" cy="470" rx="21" ry="13" fill="#bd6e49" transform="rotate(8 214 470)" />
        <path d="M114 471v9M123 473v9M132 472v8M206 472v8M215 473v9M224 471v9" stroke="#7b3b27" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Sleep */}
      <g fill="#cfc4ff" fontWeight="800">
        <text className={s.zed} x="246" y="340" fontSize="26">z</text>
        <text className={s.zed} style={delay(1.6)} x="264" y="316" fontSize="34">z</text>
      </g>

      {/* Messages */}
      <g className={s.message} style={vars({ "--fx": "150px", "--fy": "50px" })}>
        <path d="M196 196h122a20 20 0 0 1 20 20v18a20 20 0 0 1-20 20h-6l4 15-21-15h-99a20 20 0 0 1-20-20v-18a20 20 0 0 1 20-20Z" fill="#fff" />
        <circle cx="201" cy="225" r="14" fill="#7c3aed" /><circle cx="201" cy="221" r="5" fill="#fff" /><path d="M191 234q10-10 20 0" fill="#fff" />
        <text x="222" y="230" fontSize="15" fontWeight="700" fill="#2a1158">Are you open?</text>
      </g>
      <g className={s.message} style={{ ...vars({ "--fx": "-10px", "--fy": "-90px" }), ...delay(2.4) }}>
        <circle cx="560" cy="432" r="27" fill="#ff4f7f" /><path d="M560 446C536 430 546 414 560 424C574 414 584 430 560 446Z" fill="#fff" />
      </g>
    </Scene>
  );
}

/** Web apps: the paperwork flies into the screen and the owner gets to breathe. */
export function WebAppsArt() {
  return (
    <Scene label="A business owner relaxing with a hot drink while loose papers fly into a screen and turn into a tidy dashboard">
      <defs>
        <Fade id="a-wall" from="#0a1450" to="#1c3aa8" />
        <Fade id="a-desk" from="#ff9a52" to="#c0407c" />
        <Fade id="a-top" from="#ffc247" to="#ff7a3c" x2={1} />
        <Fade id="a-bar" from="#43f0dc" to="#2f7bff" />
        <Fade id="a-bar2" from="#ff8ad0" to="#8b4dff" />
        <Glow id="a-orange" color="#ff9238" />
        <SideLight id="a-light" color="#6fd8ff" />
        <Glow id="a-cyan" color="#35c8ff" />
        <clipPath id="a-head"><path d={HEAD} /></clipPath>
        <clipPath id="a-body"><path d="M40 520C40 420 74 384 128 374H186C240 384 270 420 272 520Z" /></clipPath>
      </defs>

      <rect width="600" height="600" fill="url(#a-wall)" />
      <circle className={s.glow} cx="110" cy="230" r="270" fill="url(#a-orange)" opacity="0.8" />
      <ellipse className={s.glow} cx="440" cy="290" rx="250" ry="230" fill="url(#a-cyan)" />

      {/* Shelf and plant */}
      <rect x="352" y="146" width="206" height="10" rx="5" fill="#2b55d8" />
      <path d="M376 146v-38h14v38zM394 146v-46h12v46zM410 146v-34h15v34z" fill="#ff7a59" /><path d="M394 146v-46h12v46z" fill="#ffd25e" />
      <g className={s.sway}>
        <path d="M520 122C520 92 504 82 494 78C494 104 506 118 520 122ZM520 122C520 86 532 74 546 70C548 98 536 116 520 122ZM520 122C510 104 514 78 521 64C530 82 530 104 520 122Z" fill="#35d49a" />
      </g>
      <path d="M502 120h36l-5 26h-26Z" fill="#ff5fa8" />

      {/* Chair */}
      <path d="M52 520V380C52 340 84 326 156 326S262 340 262 380V520Z" fill="#251070" />

      {/* Screen */}
      <path d="M404 404h52l8 58h-68Z" fill="#7b8fe8" /><rect x="372" y="451" width="116" height="12" rx="6" fill="#aebcff" />
      <rect x="284" y="178" width="292" height="232" rx="18" fill="#0a0d33" /><rect x="295" y="189" width="270" height="210" rx="10" fill="#f4f6ff" />
      <path d="M305 189h36v210h-36a10 10 0 0 1-10-10V199a10 10 0 0 1 10-10Z" fill="#3b26a8" />
      <circle cx="318" cy="210" r="8" fill="#ffd25e" />
      <rect x="309" y="234" width="18" height="6" rx="3" fill="#fff" /><rect x="309" y="252" width="18" height="6" rx="3" fill="#8f7fe8" /><rect x="309" y="270" width="18" height="6" rx="3" fill="#8f7fe8" /><rect x="309" y="288" width="18" height="6" rx="3" fill="#8f7fe8" />
      <rect x="353" y="201" width="96" height="58" rx="10" fill="#ff5f8f" /><rect x="458" y="201" width="96" height="58" rx="10" fill="#ff9a3c" />
      <rect x="364" y="213" width="38" height="7" rx="3.5" fill="#fff" opacity="0.7" /><rect x="364" y="229" width="62" height="16" rx="8" fill="#fff" />
      <rect x="469" y="213" width="38" height="7" rx="3.5" fill="#fff" opacity="0.7" /><rect x="469" y="229" width="50" height="16" rx="8" fill="#fff" />
      <rect x="353" y="269" width="106" height="118" rx="10" fill="#fff" />
      {[44, 66, 54, 88].map((h, i) => (
        <rect key={h} className={s.bar} style={delay(i * 0.18)} x={363 + i * 23} y={378 - h} width="16" height={h} rx="5" fill={i % 2 ? "url(#a-bar2)" : "url(#a-bar)"} />
      ))}
      <rect x="468" y="269" width="86" height="118" rx="10" fill="#fff" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="484" cy={287 + i * 27} r="9" fill="#dfe4fb" />
          <g className={s.tick} style={delay(i * 0.9)}>
            <circle cx="484" cy={287 + i * 27} r="9" fill="#1fc98b" /><path d={`M480 ${287 + i * 27}l3 3.500 6-7`} fill="none" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="500" y={283 + i * 27} width={[42, 34, 44, 30][i]} height="8" rx="4" fill="#bcc5ee" />
        </g>
      ))}


      {/* Paperwork */}
      {[
        { x: 40, y: 96, mx: "110px", my: "10px", mr: "24deg", tx: "390px", ty: "160px", c: "#ff5f8f" },
        { x: 120, y: 88, mx: "90px", my: "-6px", mr: "-18deg", tx: "310px", ty: "168px", c: "#7c5cff" },
        { x: 10, y: 180, mx: "150px", my: "-86px", mr: "38deg", tx: "420px", ty: "76px", c: "#ff9a3c" },
      ].map((p, i) => (
        <g key={p.x} className={s.paper} style={{ ...vars({ "--mx": p.mx, "--my": p.my, "--mr": p.mr, "--tx": p.tx, "--ty": p.ty }), ...delay(i * 2.5) }}>
          <path d={`M${p.x} ${p.y}h42l14 14v62h-56Z`} fill="#fff" /><path d={`M${p.x + 42} ${p.y}v14h14Z`} fill="#c8d0f5" />
          <rect x={p.x + 9} y={p.y + 14} width="24" height="7" rx="3.500" fill={p.c} />
          <path d={`M${p.x + 9} ${p.y + 34}h38M${p.x + 9} ${p.y + 46}h38M${p.x + 9} ${p.y + 58}h24`} stroke="#b4bfe8" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}

      {/* Owner */}
      <g className={s.breathe}>
        <path d="M40 520C40 420 74 384 128 374H186C240 384 270 420 272 520Z" fill="url(#a-top)" />
        <g clipPath="url(#a-body)">
          <path d="M124 370Q157 414 190 370L186 360H128Z" fill="#8a4527" />
        </g>
        <path d="M118 378Q157 424 196 378" fill="none" stroke="#fff0c9" strokeWidth="7" strokeLinecap="round" />
        <path d="M136 330H180V378Q158 402 136 378Z" fill="#8a4527" />
        <g className={s.sway}>
          <g transform="translate(160 282) rotate(5)">
            {/* Afro */}
            <path d="M-76 6C-104 -8 -102 -50 -78 -62C-76 -96 -38 -112 -14 -102C14 -120 58 -108 68 -80C98 -72 104 -28 84 -8C90 14 74 30 58 28H-56C-68 26 -78 18 -76 6Z" fill="#23102e" />
            <path d="M66 -78C92 -68 98 -30 82 -10C86 6 78 20 68 24C80 -6 80 -46 56 -84Z" fill="#6c4be0" opacity="0.65" />
            <ellipse cx="-52" cy="8" rx="9" ry="13" fill="#8a4527" /><ellipse cx="52" cy="8" rx="9" ry="13" fill="#b4693f" />
            <circle cx="-54" cy="29" r="8" fill="none" stroke="#ffd25e" strokeWidth="4.5" /><circle cx="54" cy="29" r="8" fill="none" stroke="#ffd25e" strokeWidth="4.5" />
            <path d={HEAD} fill="#a3582f" />
            <g clipPath="url(#a-head)">
              <rect x="-54" y="-80" width="108" height="150" fill="url(#a-light)" />
              <path d="M-60 -4C-54 -42 -22 -54 6 -48C32 -50 52 -34 60 -2V-90H-60Z" fill="#23102e" />
              <ellipse cx="-27" cy="26" rx="12" ry="8" fill="#ff5f7a" opacity="0.45" /><ellipse cx="35" cy="26" rx="11" ry="8" fill="#ff5f7a" opacity="0.45" />
            </g>
            <path d="M-54 -34C-30 -60 34 -60 55 -32L57 -47C34 -74 -32 -74 -57 -48Z" fill="#ff5fa8" />
            <path d="M-29 -16q11-8 22-3M17 -19q11-4 20 4" fill="none" stroke="#23102e" strokeWidth="4.5" strokeLinecap="round" />
            <g className={s.blink}>
              <ellipse cx="-17" cy="3" rx="6" ry="7.5" fill="#23102e" /><ellipse cx="28" cy="3" rx="6" ry="7.5" fill="#23102e" />
              <circle cx="-14.5" cy="0" r="2.2" fill="#fff" /><circle cx="30.5" cy="0" r="2.2" fill="#fff" />
            </g>
            <path d="M6 8q7 14-4 15" fill="none" stroke="#743518" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-13 35Q6 42 26 34Q21 55 6 55Q-8 55 -13 35Z" fill="#5e1427" /><path d="M-11 36Q6 43 24 35L21 42Q6 47 -8 42Z" fill="#fff" />
          </g>
        </g>
      </g>

      {/* Arm and hot drink */}
      <g className={s.drift}>
        <path d="M64 492C78 462 120 458 196 438" fill="none" stroke="#ff9a3c" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M206 404h48v40a16 16 0 0 1-16 16h-16a16 16 0 0 1-16-16Z" fill="#fff" /><path d="M254 414h8a11 11 0 0 1 0 24h-8" fill="none" stroke="#fff" strokeWidth="7" />
        <path d="M206 420h48v10h-48Z" fill="#43d9cf" />
        <path d="M190 424C200 414 222 416 234 420C240 423 238 430 232 430C240 432 238 440 231 440C237 443 234 450 228 449C214 458 196 454 188 446Z" fill="#a3582f" />
        <path className={s.steam} d="M220 394q-8-9 0-18t0-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <path className={s.steam} style={delay(1.4)} d="M239 394q-8-9 0-18t0-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Desk */}
      <path d="M-10 462H610V600H-10Z" fill="url(#a-desk)" /><path d="M-10 462H610V472H-10Z" fill="#ffc58a" />

      {/* The cat is relaxed too */}
      <g className={s.breathe}>
        <path d="M58 522C48 484 86 470 126 474C172 476 192 498 184 522Z" fill="#3a1c78" />
        <path d="M92 477q4 14-2 24M112 474q5 14 0 26M132 475q5 12 1 24" fill="none" stroke="#5d35ae" strokeWidth="6" strokeLinecap="round" />
        <path d="M182 520C204 528 168 540 118 533" fill="none" stroke="#3a1c78" strokeWidth="15" strokeLinecap="round" />
        <path d="M34 494L36 470L52 480Q62 477 72 480L88 470L90 494C94 516 80 526 62 526S30 516 34 494Z" fill="#4a2794" />
        <path d="M40 484l1-7 7 5zM84 484l-1-7-7 5z" fill="#ff8fb8" />
        <path d="M44 500q6 6 12 0M68 500q6 6 12 0M57 512q3 3 5 0q3 3 6 0" fill="none" stroke="#f3dcff" strokeWidth="3" strokeLinecap="round" /><path d="M59 506h7l-3.500 4Z" fill="#ff8fb8" />
      </g>
      {/* Keyboard and mouse */}
      <path d="M326 490H520L532 520H314Z" fill="#fff1e4" /><path d="M314 520H532V527H314Z" fill="#d98a6a" />
      <path d="M338 498H508M333 506H513M328 514H350M362 514H484M496 514H518" stroke="#e0b8a6" strokeWidth="4.5" strokeDasharray="13 4" />
      <ellipse cx="562" cy="508" rx="15" ry="12" fill="#fff1e4" /><path d="M562 497v8" stroke="#d98a6a" strokeWidth="3" strokeLinecap="round" />
    </Scene>
  );
}

/** Mobile apps: a happy customer, one tap away. */
export function MobileAppsArt() {
  return (
    <Scene label="A smiling customer out in the city at night, holding up a phone with an app open as a booking is confirmed">
      <defs>
        <Fade id="m-sky" from="#2a0b57" to="#e8407a" />
        <Fade id="m-hood" from="#27d3c3" to="#1273c4" />
        <Fade id="m-app" from="#ff9a3c" to="#ff3f86" x2={1} />
        <Glow id="m-sun" color="#ffb13c" />
        <SideLight id="m-light" color="#ff9fb8" />
        <Glow id="m-screen" color="#ffd9ec" />
        <clipPath id="m-head"><path d={HEAD} /></clipPath>
        <clipPath id="m-phone"><rect x="-70" y="-148" width="140" height="296" rx="20" /></clipPath>
      </defs>

      <rect width="600" height="600" fill="url(#m-sky)" />
      <circle className={s.glow} cx="250" cy="430" r="330" fill="url(#m-sun)" />

      {[[60, 60, 2.4], [150, 34, 1.8], [250, 58, 2.2], [360, 40, 2.6], [470, 66, 1.8], [560, 30, 2.2], [110, 130, 1.8], [36, 170, 2]].map(([x, y, r], i) => (
        <circle key={x} className={s.twinkle} style={delay(-i * 0.7)} cx={x} cy={y} r={r} fill="#ffe3f1" />
      ))}

      {/* City */}
      <path d="M0 600V262H62V222H118V300H160V176H232V250H282V204H340V280H392V160H462V236H512V198H566V258H600V600Z" fill="#5a1a78" />
      <path d="M0 600V338H46V306H104V360H150V288H206V344H398V300H452V340H500V284H552V330H600V600Z" fill="#3b0f60" />
      {[[18, 280], [40, 280], [78, 244], [98, 244], [78, 266], [178, 198], [200, 198], [178, 222], [212, 222], [300, 226], [320, 248], [410, 184], [434, 184], [434, 208], [530, 220], [548, 242], [20, 360], [66, 328], [84, 350], [516, 306], [534, 330], [516, 354], [576, 352], [576, 376], [20, 384]].map(([x, y], i) => (
        <rect key={`${x}-${y}`} className={i % 3 ? undefined : s.twinkle} style={i % 3 ? undefined : delay(-i * 0.5)} x={x} y={y} width="10" height="12" rx="2" fill={["#ffd25e", "#ff9ac4", "#7ff2e6"][i % 3]} />
      ))}
      {[[60, 470, 34, "#43f0dc"], [548, 470, 42, "#ffd25e"], [30, 400, 20, "#ff5fa8"], [580, 400, 22, "#8b6cff"]].map(([x, y, r, c], i) => (
        <circle key={i} className={s.drift} style={delay(-i * 1.6)} cx={x} cy={y} r={r} fill={c as string} opacity="0.35" />
      ))}

      {/* Customer */}
      <g className={s.breathe}>
        <path d="M58 600C54 470 92 416 172 400H262C340 416 374 470 372 600Z" fill="url(#m-hood)" />
        <path d="M144 414C140 372 170 362 216 362S294 372 290 414C274 446 246 456 217 456S160 446 144 414Z" fill="#0f5fa8" />
        <path d="M192 344H242V404Q217 430 192 404Z" fill="#7a3b22" />
        <path d="M188 448v54M246 448v54" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <g className={s.sway}>
          <g transform="translate(217 290) rotate(4) scale(1.120)">
            <ellipse cx="-53" cy="8" rx="9" ry="13" fill="#7a3b22" /><ellipse cx="53" cy="8" rx="9" ry="13" fill="#b5643c" />
            <path d={HEAD} fill="#95502d" />
            <g clipPath="url(#m-head)">
              <rect x="-54" y="-80" width="108" height="150" fill="url(#m-light)" />
              {/* Beard */}
              <path d="M-60 14C-46 22 -40 32 -28 30C-14 22 18 22 32 30C42 32 48 22 60 14V80H-60Z" fill="#25101f" />
              <path d="M-60 -10C-52 -40 -46 -44 0 -44C46 -44 52 -40 60 -10V-90H-60Z" fill="#25101f" />
              <ellipse cx="-31" cy="19" rx="11" ry="7" fill="#ff5f7a" opacity="0.35" /><ellipse cx="33" cy="19" rx="11" ry="7" fill="#ff5f7a" opacity="0.4" />
            </g>
            {/* High-top hair */}
            <path d="M-54 -28C-64 -74 -50 -100 -34 -98C-22 -112 -2 -106 6 -110C24 -112 34 -102 42 -98C62 -92 62 -62 54 -28C46 -52 -44 -54 -54 -28Z" fill="#25101f" />
            <path d="M42 -98C62 -92 62 -62 54 -28C52 -38 46 -44 38 -48C48 -64 48 -84 42 -98Z" fill="#8d3566" opacity="0.7" />
            <path d="M-31 -20q12-10 23-3M14 -23q12-6 22 5" fill="none" stroke="#25101f" strokeWidth="5" strokeLinecap="round" />
            <g className={s.blink}>
              <ellipse cx="-18" cy="0" rx="6.500" ry="8" fill="#25101f" /><ellipse cx="26" cy="0" rx="6.500" ry="8" fill="#25101f" />
              <circle cx="-15.500" cy="-3" r="2.400" fill="#fff" /><circle cx="28.500" cy="-3" r="2.400" fill="#fff" />
            </g>
            <path d="M5 5q8 14-4 15" fill="none" stroke="#6b2f17" strokeWidth="3.500" strokeLinecap="round" />
            <path d="M-21 32Q3 39 28 31Q24 57 4 57Q-15 57 -21 32Z" fill="#6a1329" /><path d="M-20 33Q3 40 27 32L24 42Q3 48 -16 42Z" fill="#fff" /><path d="M-9 53Q3 44 16 52Q4 60 -9 53Z" fill="#ff6b83" />
          </g>
        </g>
      </g>

      {/* Phone in hand */}
      <g className={s.phone}>
        <path d="M330 600C350 560 392 530 414 470" fill="none" stroke="#1787c8" strokeWidth="70" strokeLinecap="round" />
        <path d="M392 470C380 440 392 420 420 420H466C492 420 500 446 488 474C478 500 408 506 392 470Z" fill="#95502d" />
        <circle className={s.glow} cx="438" cy="294" r="220" fill="url(#m-screen)" opacity="0.6" />
        <g transform="translate(438 294) rotate(7)">
          <rect x="-79" y="-157" width="158" height="314" rx="28" fill="#1a0a33" /><rect x="-79" y="-157" width="158" height="314" rx="28" fill="none" stroke="#c9a7ff" strokeWidth="3" />
          <g clipPath="url(#m-phone)">
            <rect x="-70" y="-148" width="140" height="296" fill="#fff7f1" />
            <path d="M-70 -148H70V-24Q0 0 -70 -24Z" fill="url(#m-app)" />
            <rect x="-22" y="-142" width="44" height="11" rx="5.500" fill="#1a0a33" />
            <rect x="-56" y="-118" width="58" height="10" rx="5" fill="#fff" /><rect x="-56" y="-102" width="38" height="7" rx="3.500" fill="#fff" opacity="0.7" /><circle cx="46" cy="-108" r="12" fill="#ffd25e" />
            {/* Calendar card */}
            <rect x="-56" y="-78" width="112" height="98" rx="14" fill="#fff" /><rect x="-56" y="-78" width="112" height="98" rx="14" fill="none" stroke="#f3d5e4" strokeWidth="2" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={-39 + (i % 4) * 26} cy={-58 + Math.floor(i / 4) * 28} r="8.500" fill={i === 6 ? "#7c3aed" : "#f2e3f5"} />
            ))}
            <path d="M9 -30l3.500 4 7-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-56" y="34" width="74" height="9" rx="4.500" fill="#4a2560" /><rect x="-56" y="50" width="100" height="7" rx="3.500" fill="#dcc6e2" />
            <g className={s.press}>
              <rect x="-56" y="72" width="112" height="38" rx="19" fill="#7c3aed" /><text x="0" y="97" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">Book</text>
            </g>
            <circle className={s.tap} cx="0" cy="91" r="26" fill="none" stroke="#fff" strokeWidth="7" />
          </g>
        </g>
        {/* Fingers and thumb around the phone */}
        <path d="M352 398q-2-12 11-12l16 2q9 3 7 11t-11 8l-14-1q-8-1-9-8ZM349 424q-1-12 12-11l15 2q9 3 7 11t-11 8l-14-2q-8-1-9-8Z" fill="#7a3b22" />
        <path d="M486 476C516 452 524 420 513 394C507 380 488 382 489 398C491 420 482 434 462 446Z" fill="#a85c36" />
      </g>

      {/* Good news */}
      <g className={s.pop} style={vars({ "--fx": "150px", "--fy": "150px" })}>
        <rect x="236" y="112" width="128" height="46" rx="23" fill="#fff" /><circle cx="260" cy="135" r="13" fill="#1fc98b" /><path d="M254 135l4 5 8-9" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
        <text x="281" y="141.500" fontSize="18" fontWeight="700" fill="#3a1257">Booked</text>
      </g>
      <g className={s.pop} style={{ ...vars({ "--fx": "-80px", "--fy": "150px" }), ...delay(0.25) }}>
        <circle cx="552" cy="142" r="26" fill="#ff3f6f" /><path d="M552 156C528 140 538 124 552 134C566 124 576 140 552 156Z" fill="#fff" />
      </g>
      <g className={s.pop} style={{ ...vars({ "--fx": "-60px", "--fy": "60px" }), ...delay(0.45) }}>
        <circle cx="560" cy="300" r="23" fill="#ffd25e" /><path d="M560 286l4.500 9.200 10 1.400-7.300 7 1.800 10-9-4.800-9 4.800 1.800-10-7.300-7 10-1.400Z" fill="#fff" />
      </g>
    </Scene>
  );
}
