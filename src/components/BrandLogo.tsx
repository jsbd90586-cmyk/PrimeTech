import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'h-9 w-auto' }) => {
  return (
    <svg
      viewBox="0 0 190 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="PrimeTech"
    >
      {/* Geometric Hexagon Prism Emblem */}
      <path
        d="M22 4L38 13.2V31.6L22 40.8L6 31.6V13.2L22 4Z"
        fill="#0F293D"
        stroke="#38BDF8"
        strokeWidth="2"
      />
      <path
        d="M23.5 11L15 24H21.5L19.5 34L29.5 20.5H23L23.5 11Z"
        fill="#EF4A23"
      />

      {/* PRIME Wordmark */}
      <text
        x="48"
        y="25"
        fill="#FFFFFF"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="0.8"
      >
        PRIME
      </text>

      {/* TECH Wordmark */}
      <text
        x="114"
        y="25"
        fill="#EF4A23"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="0.8"
      >
        TECH
      </text>

      {/* Subtle Underline Accent */}
      <rect x="48" y="31" width="118" height="2.2" rx="1.1" fill="#38BDF8" opacity="0.7" />
      <text
        x="48"
        y="42"
        fill="#94A3B8"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="1.6"
      >
        TOTAL TECH &amp; APPLIANCES
      </text>
    </svg>
  );
};
