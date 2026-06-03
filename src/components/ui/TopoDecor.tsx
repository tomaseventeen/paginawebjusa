/** Patrones SVG reutilizables — curvas de nivel y grilla de levantamiento */
export function TopoLines({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 800 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <path
        d="M0 420 Q200 380 400 400 T800 380"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.35"
      />
      <path
        d="M0 360 Q180 320 380 340 T800 310"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.28"
      />
      <path
        d="M0 300 Q220 260 440 280 T800 250"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.22"
      />
      <path
        d="M0 480 Q250 440 500 460 T800 430"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.3"
      />
      <path
        d="M0 540 Q200 500 400 520 T800 490"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.25"
      />
      <ellipse cx="620" cy="200" rx="120" ry="45" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
      <ellipse cx="640" cy="200" rx="90" ry="34" stroke="currentColor" strokeWidth="0.8" opacity="0.18" />
      <ellipse cx="660" cy="200" rx="60" ry="22" stroke="currentColor" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}

export function SurveyGrid({ className = "" }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        backgroundImage: `
          linear-gradient(rgba(212, 100, 42, 0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212, 100, 42, 0.08) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
      }}
      aria-hidden
    />
  );
}

export function CornerMarks({ className = "" }: { className?: string }) {
  return (
    <>
      <span className={`pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-jusa-amber ${className}`} />
      <span className={`pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-jusa-amber ${className}`} />
      <span className={`pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-jusa-amber ${className}`} />
      <span className={`pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-jusa-amber ${className}`} />
    </>
  );
}
