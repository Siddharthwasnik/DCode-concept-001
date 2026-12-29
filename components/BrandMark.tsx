export function BrandWordmark({ className = 'h-4 w-auto fill-current' }: { className?: string }) {
  return (
    <svg viewBox="0 0 210 24" className={className} aria-hidden="true">
      <text
        x="0"
        y="18"
        fontFamily="var(--font-barlow-condensed), 'Barlow Condensed', sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="0.5"
      >
        D&apos;C
      </text>
      <path
        d="M27 12c0-4.2 3.1-7.2 7-7.2 3.9 0 6.8 2.9 6.8 6.8 0 3.5-2.5 6.1-5.8 6.1-2.9 0-5.1-2-5.1-4.6 0-2.3 1.7-4 3.9-4 1.8 0 3.1 1.2 3.1 2.8 0 1.3-1 2.3-2.3 2.3-1 0-1.8-.7-1.8-1.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="44"
        y="18"
        fontFamily="var(--font-barlow-condensed), 'Barlow Condensed', sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="0.5"
      >
        DE GURUKUL
      </text>
    </svg>
  );
}

export function WireframeGlobe({ className = 'w-14 h-8 text-on-surface' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 36"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <ellipse cx="32" cy="18" rx="26" ry="13" />
      <ellipse cx="32" cy="18" rx="16" ry="13" />
      <ellipse cx="32" cy="18" rx="6" ry="13" />
      <line x1="6" y1="18" x2="58" y2="18" />
      <path d="M10 11.5 Q32 15 54 11.5" />
      <path d="M10 24.5 Q32 21 54 24.5" />
    </svg>
  );
}

export function GiantWordmark({ decorative = false }: { decorative?: boolean }) {
  return (
    <svg
      viewBox="0 0 1300 185"
      className="w-full h-auto block text-white"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : "D'CODE GURUKUL"}
      aria-hidden={decorative || undefined}
    >
      {/* D */}
      <path
        d="M18 16h44c26 0 42 15 42 46v62c0 31-16 46-42 46H18V16zm24 22v110h18c13 0 20-8 20-26V64c0-18-7-26-20-26H42z"
        fill="currentColor"
      />
      {/* Apostrophe */}
      <path d="M122 16h20l-8 34h-15l3-34z" fill="currentColor" />
      {/* C */}
      <path
        d="M198 14c25 0 40 14 40 42v10h-23V56c0-14-6-21-17-21-12 0-18 8-18 24v68c0 16 6 24 18 24 11 0 17-7 17-21v-14h23v14c0 28-15 42-40 42-26 0-42-15-42-46V60c0-31 16-46 42-46z"
        fill="currentColor"
      />
      {/* Spiral O */}
      <path
        d="M302 26c26 0 45 20 45 48 0 34-23 62-56 62-29 0-48-19-48-46 0-27 20-46 46-46 22 0 37 14 37 34 0 18-13 31-31 31-16 0-26-10-26-23 0-12 9-21 22-21 11 0 18 7 18 16 0 9-7 15-16 15-8 0-13-4-13-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="round"
      />
      {/* D */}
      <path
        d="M368 16h44c26 0 42 15 42 46v62c0 31-16 46-42 46h-44V16zm24 22v110h18c13 0 20-8 20-26V64c0-18-7-26-20-26h-18z"
        fill="currentColor"
      />
      {/* E */}
      <path d="M472 16h68v22h-44v42h36v22h-36v46h46v22h-70V16z" fill="currentColor" />
      {/* G */}
      <path
        d="M636 14c26 0 41 14 41 42v8h-23v-8c0-14-6-21-18-21-12 0-18 8-18 24v68c0 16 6 24 18 24 12 0 18-7 18-22v-22h-19V86h42v42c0 28-15 44-41 44-27 0-42-16-42-46V60c0-31 15-46 42-46z"
        fill="currentColor"
      />
      {/* Stepped / Pixelated U */}
      <path
        d="M698 16h24v106h14v18h16v-18h14V16h24v114h-14v16h-14v16h-36v-16h-14v-16h-14V16z"
        fill="currentColor"
      />
      {/* R */}
      <path
        d="M810 16h44c25 0 40 13 40 40v14c0 18-8 29-22 34l25 66h-25l-22-61h-16v61h-24V16zm24 22v50h19c12 0 18-6 18-19V57c0-13-6-19-18-19h-19z"
        fill="currentColor"
      />
      {/* U */}
      <path
        d="M914 16h24v112c0 15 6 22 18 22s18-7 18-22V16h24v110c0 30-15 46-42 46s-42-16-42-46V16z"
        fill="currentColor"
      />
      {/* K */}
      <path
        d="M1018 16h24v68l38-68h26l-37 64 40 90h-26l-30-70-11 18v52h-24V16z"
        fill="currentColor"
      />
      {/* U */}
      <path
        d="M1120 16h24v112c0 15 6 22 18 22s18-7 18-22V16h24v110c0 30-15 46-42 46s-42-16-42-46V16z"
        fill="currentColor"
      />
      {/* L */}
      <path d="M1222 16h24v132h44v22h-68V16z" fill="currentColor" />
    </svg>
  );
}

export function FilmGrainOverlay() {
  return (
    <svg
      className="pointer-events-none fixed inset-0 z-50 w-full h-full opacity-5"
      aria-hidden="true"
    >
      <filter id="gurukul-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#gurukul-grain)" />
    </svg>
  );
}
