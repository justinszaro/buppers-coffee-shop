import { cn } from "~/lib/utils"

const BULB_COUNT = 48

const BULB_COLORS = [
  "bg-buppers-red text-buppers-red",
  "bg-amber text-amber",
  "bg-cream text-cream",
  "bg-buppers-green text-buppers-green",
]

export function HolidayLights() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[26px] overflow-hidden border-b border-line bg-paper/92"
    >
      <div className="absolute top-1.5 right-0 left-0 h-px bg-fur-deep opacity-35" />
      <div className="relative flex justify-between px-2.5">
        {Array.from({ length: BULB_COUNT }, (_, i) => (
          <span
            key={i}
            className={cn(
              "flex flex-col items-center",
              i % 2 === 1 && "translate-y-0.5"
            )}
          >
            <span className="mt-1 h-[5px] w-1 rounded-[1px] bg-fur-deep" />
            <span
              className={cn(
                "animate-twinkle h-[11px] w-2 rounded-[50%_50%_50%_50%/40%_40%_60%_60%]",
                BULB_COLORS[i % BULB_COLORS.length]
              )}
              style={{ animationDelay: `${(i % 6) * 0.35}s` }}
            />
          </span>
        ))}
      </div>
    </div>
  )
}
