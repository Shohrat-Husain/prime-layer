"use client";

interface BotSpriteProps {
  scanning: boolean;
  tiltDeg?: number;
}

export default function BotSprite({ scanning, tiltDeg = 0 }: BotSpriteProps) {
  return (
    <div
      style={{
        transform: `rotate(${tiltDeg.toFixed(1)}deg)`,
        transition: "transform 0.16s ease-out",
      }}
    >
      <svg
        width="76"
        height="64"
        viewBox="0 0 96 80"
        fill="none"
        className="drop-shadow-[0_16px_28px_rgba(14,165,233,0.45)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="droneChassis" x1="18" y1="14" x2="78" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="droneWing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#091428" />
          </linearGradient>
          <linearGradient id="droneBeam" x1="48" y1="48" x2="48" y2="79" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="thrusterFlame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left & Right Turbine Arms */}
        <line x1="22" y1="28" x2="34" y2="33" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        <line x1="74" y1="28" x2="62" y2="33" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />

        {/* Left Spinning Turbine Ring + Thruster Plume */}
        <ellipse cx="16" cy="24" rx="13" ry="5" fill="#091428" stroke="#38bdf8" strokeWidth="2" />
        <ellipse cx="16" cy="24" rx="7" ry="2.2" fill="#38bdf8" fillOpacity="0.45" className="animate-pulse" />
        <path d="M11 29 L16 42 L21 29 Z" fill="url(#thrusterFlame)" />

        {/* Right Spinning Turbine Ring + Thruster Plume */}
        <ellipse cx="80" cy="24" rx="13" ry="5" fill="#091428" stroke="#38bdf8" strokeWidth="2" />
        <ellipse cx="80" cy="24" rx="7" ry="2.2" fill="#38bdf8" fillOpacity="0.45" className="animate-pulse" />
        <path d="M75 29 L80 42 L85 29 Z" fill="url(#thrusterFlame)" />

        {/* Sleek Stealth Drone Fuselage */}
        <path
          d="M32 18 H64 L72 33 L62 47 H34 L24 33 Z"
          fill="url(#droneChassis)"
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        <path d="M36 22 H60" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />

        {/* Top Navigation Fin & Beacon */}
        <path d="M44 12 H52 L50 18 H46 Z" fill="url(#droneWing)" />
        <circle cx="48" cy="10.5" r="2.2" fill={scanning ? "#34d399" : "#38bdf8"} />

        {/* Obsidian Visor Core */}
        <rect x="30" y="26.5" width="36" height="13" rx="6.5" fill="#091428" stroke="#38bdf8" strokeWidth="1.1" />

        {/* Central Gimbal Camera Lens */}
        <circle cx="48" cy="33" r="5.4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.4" />
        <circle cx="48" cy="33" r={scanning ? 3.2 : 2.5} fill={scanning ? "#34d399" : "#38bdf8"} />
        <circle cx="46.8" cy="31.8" r="1" fill="#ffffff" />

        {/* Side Telemetry Status LEDs */}
        <circle cx="36" cy="33" r="1.6" fill="#22d3ee" />
        <circle cx="60" cy="33" r="1.6" fill="#22d3ee" />

        {/* Central Flight Thruster Glow */}
        <ellipse cx="48" cy="49" rx="11" ry="2.4" fill="#38bdf8" fillOpacity="0.55" />

        {/* Optical Calibration Scan Cone */}
        {scanning && <path d="M38 48 L22 79 H74 L58 48 Z" fill="url(#droneBeam)" />}
      </svg>
    </div>
  );
}
