"use client";

import Image from "next/image";
import { useId } from "react";
import type { Pattern, Shape } from "@/lib/data";

// تفتيح/تغميق لون hex
function shade(hex: string, amount: number) {
  const n = parseInt(hex.replace("#", ""), 16);
  let r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  if (amount >= 0) {
    r += (255 - r) * amount;
    g += (255 - g) * amount;
    b += (255 - b) * amount;
  } else {
    r *= 1 + amount;
    g *= 1 + amount;
    b *= 1 + amount;
  }
  const h = (v: number) => Math.round(v).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

function PatternDef({ id, pattern, color }: { id: string; pattern: Pattern; color: string }) {
  const line = shade(color, -0.18);
  const light = shade(color, 0.25);
  switch (pattern) {
    case "damask":
      return (
        <pattern id={id} width="34" height="34" patternUnits="userSpaceOnUse">
          <rect width="34" height="34" fill={color} />
          <path d="M17 4c4 5 9 7 9 13s-5 8-9 13c-4-5-9-7-9-13s5-8 9-13z" fill="none" stroke={line} strokeWidth="1.3" />
          <circle cx="17" cy="17" r="2.2" fill={line} />
          <circle cx="0" cy="0" r="2" fill={light} />
          <circle cx="34" cy="34" r="2" fill={light} />
        </pattern>
      );
    case "stripes":
      return (
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill={color} />
          <rect width="4" height="14" fill={light} opacity=".55" />
        </pattern>
      );
    case "quilted":
      return (
        <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="26" height="26" fill={color} />
          <path d="M0 0H26M0 0V26" stroke={line} strokeWidth="1" strokeDasharray="3 2" />
        </pattern>
      );
    case "floral":
      return (
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill={color} />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="20" cy="14" rx="3" ry="6" fill={line} opacity=".55" transform={`rotate(${a} 20 20)`} />
          ))}
          <circle cx="20" cy="20" r="2.5" fill={light} />
        </pattern>
      );
    default:
      return (
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={shade(color, -0.08)} />
        </linearGradient>
      );
  }
}

type Props = {
  shape: Shape;
  pattern: Pattern;
  color: string;
  image?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
};

export default function ProductVisual({ shape, pattern, color, image, alt = "", className = "", priority }: Props) {
  const uid = useId().replace(/:/g, "");
  const pid = `p${uid}`;

  // لو فيه صورة حقيقية نعرضها
  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={image} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" priority={priority} />
      </div>
    );
  }

  const dark = shade(color, -0.25);
  const pillow = shade(color, 0.45);

  return (
    <div className={`relative overflow-hidden ${className}`} role="img" aria-label={alt}>
      <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <PatternDef id={pid} pattern={pattern} color={color} />
          <linearGradient id={`bg${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7f2ea" />
            <stop offset="1" stopColor="#ece4d7" />
          </linearGradient>
          <linearGradient id={`sh${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".18" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#bg${uid})`} />
        <rect y="235" width="400" height="65" fill="#e2d8c8" />

        {shape === "bed" && (
          <g>
            {/* headboard */}
            <rect x="70" y="40" width="260" height="120" rx="18" fill="#cbb89c" />
            <rect x="82" y="52" width="236" height="96" rx="12" fill="#d8c8af" />
            {/* mattress base */}
            <rect x="55" y="150" width="290" height="95" rx="8" fill={dark} />
            {/* pillows */}
            <rect x="92" y="118" width="100" height="44" rx="16" fill={pillow} />
            <rect x="208" y="118" width="100" height="44" rx="16" fill={pillow} />
            <rect x="120" y="132" width="70" height="34" rx="12" fill={`url(#${pid})`} />
            <rect x="210" y="132" width="70" height="34" rx="12" fill={`url(#${pid})`} />
            {/* spread */}
            <path d="M50 168 Q200 156 350 168 L358 252 Q200 262 42 252 Z" fill={`url(#${pid})`} />
            <path d="M50 168 Q200 156 350 168 L358 252 Q200 262 42 252 Z" fill={`url(#sh${uid})`} />
            <path d="M48 200 Q200 190 352 200" stroke={shade(color, -0.3)} strokeWidth="2" fill="none" opacity=".35" />
            {/* legs */}
            <rect x="62" y="252" width="10" height="14" fill="#9c8564" />
            <rect x="328" y="252" width="10" height="14" fill="#9c8564" />
          </g>
        )}

        {shape === "folded" && (
          <g>
            {[0, 1, 2].map((i) => {
              const y = 210 - i * 46;
              const w = 230 - i * 10;
              const x = 200 - w / 2;
              return (
                <g key={i}>
                  <rect x={x} y={y} width={w} height="44" rx="14" fill={`url(#${pid})`} />
                  <rect x={x} y={y} width={w} height="44" rx="14" fill={`url(#sh${uid})`} />
                  <path d={`M${x + 10} ${y + 22} H${x + w - 10}`} stroke={shade(color, -0.2)} strokeWidth="1.5" opacity=".4" />
                </g>
              );
            })}
            {/* ribbon */}
            <rect x="188" y="114" width="24" height="140" fill="#b8925a" opacity=".9" />
            <circle cx="200" cy="114" r="10" fill="#b8925a" />
          </g>
        )}

        {shape === "duvet" && (
          <g>
            <ellipse cx="200" cy="250" rx="160" ry="12" fill="#000" opacity=".08" />
            <rect x="60" y="120" width="280" height="125" rx="40" fill={`url(#${pid})`} />
            <rect x="60" y="120" width="280" height="125" rx="40" fill={`url(#sh${uid})`} />
            {[110, 160, 210, 260, 300].map((x) => (
              <path key={x} d={`M${x} 128 Q${x - 6} 182 ${x} 238`} stroke={shade(color, -0.2)} strokeWidth="1.5" fill="none" opacity=".5" />
            ))}
            <rect x="60" y="120" width="280" height="125" rx="40" fill="none" stroke={shade(color, -0.15)} strokeWidth="3" />
          </g>
        )}
      </svg>
    </div>
  );
}
