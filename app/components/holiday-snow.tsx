import type { CSSProperties } from "react"

const FLAKE_COUNT = 50

/**
 * Deterministic pseudo-random number in [0, 1) so the flakes look scattered
 * but stay identical between renders.
 */
function seeded(index: number, salt: number): number {
  const x = Math.sin((index + 1) * salt) * 10000
  return x - Math.floor(x)
}

const FLAKES = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  const size = 2.5 + seeded(i, 78.2) * 4
  return {
    left: `${seeded(i, 12.9) * 100}%`,
    width: size,
    height: size,
    opacity: 0.55 + seeded(i, 5.7) * 0.4,
    animationDuration: `${11 + seeded(i, 37.7) * 12}s`,
    animationDelay: `${-seeded(i, 4.1) * 23}s`,
    "--drift": `${(seeded(i, 9.3) - 0.5) * 70}px`,
  } as CSSProperties
})

export function HolidaySnow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-60 overflow-hidden motion-reduce:hidden"
    >
      {FLAKES.map((style, i) => (
        <span
          key={i}
          className="animate-snowfall absolute -top-2.5 rounded-full bg-[#b9cfcc] shadow-[0_0_2px_rgba(20,50,46,0.35)]"
          style={style}
        />
      ))}
    </div>
  )
}
