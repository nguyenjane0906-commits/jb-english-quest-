import React from "react";

interface CoinMascotProps {
  size?: number;
  className?: string;
}

/**
 * Original JANE BÉ Antique Coin Portal Emblem
 * Brass/gold antique coin with carved doorway portal and subtle botanical moss leaves.
 */
export function CoinMascot({ size = 44, className = "" }: CoinMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Biểu tượng Đồng Xu Cổ JANE BÉ"
      role="img"
    >
      {/* Outer antique brass coin */}
      <circle cx="32" cy="32" r="30" fill="#B99A53" stroke="#344C3D" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="25" fill="#E5D4AC" stroke="#8C6F32" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="32" cy="32" r="21" fill="#F4EBD8" stroke="#B99A53" strokeWidth="1.2" />

      {/* Carved arched doorway portal (JB Coin Portal motif) */}
      <path
        d="M23 47V29C23 23.8 27.0 19.5 32 19.5C37.0 19.5 41 23.8 41 29V47H23Z"
        fill="#344C3D"
        stroke="#8C6F32"
        strokeWidth="1.6"
      />
      {/* Warm inner light arch */}
      <path
        d="M27.5 47V31.5C27.5 28.8 29.5 26.5 32 26.5C34.5 26.5 36.5 28.8 36.5 31.5V47H27.5Z"
        fill="#F4EBD8"
      />
      {/* Subtle path inside doorway */}
      <path d="M30 47L31.4 36H32.6L34 47H30Z" fill="#B99A53" />
      {/* Tiny star spark above portal */}
      <path
        d="M32 12.5L33 15L35.5 16L33 17L32 19.5L31 17L28.5 16L31 15L32 12.5Z"
        fill="#B99A53"
      />
      {/* Moss botanical leaves flanking doorway */}
      <path
        d="M17.5 39C15.5 34.5 16.5 29 20.5 26.5C20.5 31.5 19.8 35.5 17.5 39Z"
        fill="#648968"
      />
      <path
        d="M46.5 39C48.5 34.5 47.5 29 43.5 26.5C43.5 31.5 44.2 35.5 46.5 39Z"
        fill="#648968"
      />
    </svg>
  );
}
