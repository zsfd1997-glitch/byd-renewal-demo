<template>
  <svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" style="width:100%; height:100%;">
    <defs>
      <linearGradient id="carBody" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="60%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
      <linearGradient id="carWindow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1e293b" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
    </defs>
    <path d="M 20 90 Q 30 65 60 60 L 95 40 Q 110 30 130 30 L 175 32 Q 195 35 210 60 L 222 75 Q 224 88 220 95 L 215 100 L 25 100 Q 18 95 20 90 Z" fill="url(#carBody)" />
    <path d="M 65 60 L 100 42 Q 112 35 130 35 L 168 36 Q 180 38 188 50 L 195 62 L 65 62 Z" fill="url(#carWindow)" opacity="0.9" />
    <line x1="125" y1="35" x2="125" y2="62" stroke="#94a3b8" stroke-width="1.5" />
    <circle cx="65" cy="100" r="15" fill="#1a1a1a" />
    <circle cx="65" cy="100" r="7" fill="#475569" />
    <circle cx="65" cy="100" r="3" fill="#1a1a1a" />
    <circle cx="190" cy="100" r="15" fill="#1a1a1a" />
    <circle cx="190" cy="100" r="7" fill="#475569" />
    <circle cx="190" cy="100" r="3" fill="#1a1a1a" />
    <ellipse cx="218" cy="80" rx="6" ry="3" fill="#fef3c7" opacity="0.8" />
    <ellipse cx="125" cy="118" rx="105" ry="3" fill="#000" opacity="0.1" />
  </svg>
</template>
