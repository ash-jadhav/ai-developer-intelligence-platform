import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { outer: 28, inner: 16, text: "text-xs" },
  md: { outer: 40, inner: 22, text: "text-sm" },
  lg: { outer: 56, inner: 30, text: "text-base" },
};

export const Logo: React.FC<LogoProps> = ({ size = "md" }) => {
  const { outer, inner } = sizeMap[size];
  return (
    <svg
      width={outer}
      height={outer}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="40" height="40" rx="10" fill="url(#brandGrad)" />
      <path
        d="M12 26 L20 14 L28 26"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M15 22 L25 22"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="20" cy="14" r="2" fill="white" />
      <defs>
        <linearGradient id="brandGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6272f3" />
          <stop offset="1" stopColor="#4143cd" />
        </linearGradient>
      </defs>
      <title>AI Developer Intelligence</title>
    </svg>
  );
};
