import { Link2, Globe, MousePointer2 } from "lucide-react";

export function LinkArt() {
  return (
    <div
      className="artwork relative aspect-[6/5] w-full select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 500"
        className="absolute inset-0 size-full overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="edge" x2="0.48" y2="1">
            <stop stopColor="#b492ff" />
            <stop offset=".24" stopColor="#6530e7" />
            <stop offset=".48" stopColor="#4821bd" />
            <stop offset=".8" stopColor="#8961f6" />
            <stop offset="1" stopColor="#4724af" />
          </linearGradient>
          <linearGradient id="surface" x2=".25" y2="1">
            <stop stopColor="#dccbff" />
            <stop offset=".18" stopColor="#b595ff" />
            <stop offset=".6" stopColor="#8654fb" />
            <stop offset="1" stopColor="#5b29de" />
          </linearGradient>
          <linearGradient id="light" x2=".35" y2="1">
            <stop stopColor="white" />
            <stop offset=".32" stopColor="#dfd5ff" />
            <stop offset="1" stopColor="#a585ff" />
          </linearGradient>
          <linearGradient id="glint" x2="1" y2=".4">
            <stop stopColor="#fff" stopOpacity=".1" />
            <stop offset=".35" stopColor="white" />
            <stop offset=".75" stopColor="#fff" stopOpacity=".1" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <path
            id="star"
            d="M0 -20 Q2 -2 18 0 Q2 2 0 20 Q-2 2 -18 0 Q-2 -2 0 -20"
          />
          <path
            id="ring"
            d="M-133 -56H-21 A56 56 0 0 1 -21 56H-133 A56 56 0 0 1 -133 -56Z"
          />
          <filter id="depth" x="-50%" y="-60%" width="200%" height="250%">
            <feDropShadow
              dx="-6"
              dy="20"
              stdDeviation="16"
              floodColor="#5028bb"
              floodOpacity=".28"
            />
          </filter>
          <clipPath id="over">
            <path d="M-100 -130H100V38L28 25L-22 -14L-100 -47Z" />
          </clipPath>
          <g id="front">
            <use href="#ring" stroke="url(#edge)" strokeWidth="48" y="16" />
            <use href="#ring" stroke="url(#surface)" strokeWidth="48" />
            <use href="#ring" stroke="url(#glint)" strokeWidth="3" y="-21" />
          </g>
        </defs>
        <g stroke="#c6b7fa" strokeWidth="1.3" transform="rotate(-26 300 250)">
          <ellipse cx="300" cy="250" rx="295" ry="127" strokeDasharray="5 7" />
          <ellipse cx="300" cy="250" rx="302" ry="176" opacity=".44" />
          <circle cx="5" cy="250" r="5" fill="#956bff" />
          <circle cx="598" cy="222" r="6" fill="#7446de" />
        </g>
        <g filter="url(#depth)">
          <g transform="translate(305 246) rotate(-34)">
            <use href="#front" transform="translate(-7 -18)" />
            <g transform="translate(7 18) scale(-1 1)">
              <use href="#ring" stroke="#9670f1" strokeWidth="48" y="16" />
              <use href="#ring" stroke="url(#light)" strokeWidth="48" />
              <use href="#ring" stroke="url(#glint)" strokeWidth="3" y="-21" />
            </g>
            <g clipPath="url(#over)">
              <use href="#front" transform="translate(-7 -18)" />
            </g>
          </g>
        </g>
        <use href="#star" x="514" y="81" fill="#7844e8" />
        <use
          href="#star"
          transform="translate(538 109) scale(.52)"
          fill="#af90ff"
        />
        <use
          href="#star"
          transform="translate(87 332) scale(.74)"
          fill="#804af4"
        />
        <use
          href="#star"
          transform="translate(347 113) scale(.55)"
          fill="#fff"
        />
        <circle cx="205" cy="438" r="5" fill="#bba1fc" />
      </svg>
      <div className="absolute top-[12%] left-[4%] flex -rotate-6 items-center gap-2 rounded-xl border border-white bg-white/90 px-2 py-2 text-[10px] sm:px-4 sm:py-3 text-muted-foreground shadow-[0_10px_30px_#4020901f] sm:text-sm">
        <Globe className="size-4" />
        example.com/events/summer-2026…
      </div>
      <div className="absolute bottom-[15%] right-[4%] flex rotate-6 items-center gap-3 rounded-2xl border border-white bg-white px-2 py-1.5 text-sm sm:px-4 sm:py-3 font-semibold tracking-tight text-primary shadow-[0_12px_36px_#40209033] sm:text-xl">
        <span className="rounded-lg bg-accent p-2">
          <Link2 className="size-5" />
        </span>
        shortivo.ly/summer
        <MousePointer2
          className="absolute -bottom-6 right-2 size-11 fill-primary text-white drop-shadow-md"
          strokeWidth={1.6}
        />
      </div>
    </div>
  );
}
