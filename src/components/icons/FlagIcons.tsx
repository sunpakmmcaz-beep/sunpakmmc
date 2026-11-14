import React from "react";

export function AzFlag({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`rounded-[2px] shadow-xs overflow-hidden shrink-0 border border-black/10 inline-block ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Top Stripe: Blue */}
      <rect width="24" height="5.333" fill="#0092bc" />
      {/* Middle Stripe: Red */}
      <rect y="5.333" width="24" height="5.333" fill="#e4002b" />
      {/* Bottom Stripe: Green */}
      <rect y="10.666" width="24" height="5.334" fill="#009933" />
      {/* Center Crescent (White outer, Red inner) */}
      <circle cx="10.8" cy="8" r="2.1" fill="#ffffff" />
      <circle cx="11.3" cy="8" r="1.7" fill="#e4002b" />
      {/* 8-pointed Star */}
      <polygon
        points="13.10,6.90 13.30,7.55 13.88,7.22 13.55,7.80 14.20,8.00 13.55,8.20 13.88,8.78 13.30,8.45 13.10,9.10 12.90,8.45 12.32,8.78 12.65,8.20 12.00,8.00 12.65,7.80 12.32,7.22 12.90,7.55"
        fill="#ffffff"
      />
    </svg>
  );
}

export function RuFlag({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`rounded-[2px] shadow-xs overflow-hidden shrink-0 border border-black/10 inline-block ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* White Stripe */}
      <rect width="24" height="5.333" fill="#ffffff" />
      {/* Blue Stripe */}
      <rect y="5.333" width="24" height="5.333" fill="#0039a6" />
      {/* Red Stripe */}
      <rect y="10.666" width="24" height="5.334" fill="#d52b1e" />
    </svg>
  );
}

export function EnFlag({ className = "w-5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={`rounded-[2px] shadow-xs overflow-hidden shrink-0 border border-black/10 inline-block ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <clipPath id="uk-flag-clip">
        <rect width="60" height="40" />
      </clipPath>
      <g clipPath="url(#uk-flag-clip)">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#ffffff" strokeWidth="8" />
        <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="4" />
        <path d="M30 0V40M0 20H60" stroke="#ffffff" strokeWidth="12" />
        <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="7" />
      </g>
    </svg>
  );
}

export function FlagIcon({
  lang,
  className = "w-5 h-3.5",
}: {
  lang: "az" | "ru" | "en";
  className?: string;
}) {
  switch (lang) {
    case "az":
      return <AzFlag className={className} />;
    case "ru":
      return <RuFlag className={className} />;
    case "en":
      return <EnFlag className={className} />;
    default:
      return null;
  }
}

