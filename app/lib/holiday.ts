/**
 * Whether the holiday decorations should show today.
 * `VITE_HOLIDAY=on|off` forces it either way; otherwise it is on from Dec 1 to Jan 18.
 */
export function isHolidaySeason(today = new Date()): boolean {
  const override = import.meta.env.VITE_HOLIDAY
  if (override === "on") return true
  if (override === "off") return false

  const month = today.getMonth()
  const day = today.getDate()
  return month === 11 || (month === 0 && day <= 18)
}
