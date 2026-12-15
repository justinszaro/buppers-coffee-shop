import { Link } from "react-router"
import { Menu } from "lucide-react"
import { cn } from "~/lib/utils"
import { DuoMark } from "~/components/duo-mark"
import { HolidayLights } from "~/components/holiday-lights"
import { HolidaySnow } from "~/components/holiday-snow"
import { isHolidaySeason } from "~/lib/holiday"
import { Button } from "~/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet"

interface NavBarProps {
  active?: "home" | "order" | "admin"
}

export function NavBar({ active }: NavBarProps) {
  const links = [
    { id: "home", label: "Home", href: "/" },
    { id: "order", label: "Order", href: "/order" },
    { id: "admin", label: "Staff", href: "/admin" },
  ]

  const holiday = isHolidaySeason()

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/86 backdrop-blur-[12px]">
        <div className="mx-auto flex h-[70px] max-w-[1160px] items-center justify-between px-7 max-[520px]:px-[18px]">
          <Link to="/" className="no-underline">
            <div className="flex items-center gap-[11px]">
              <DuoMark size={38} variant="color" />
              <span className="font-heading text-[26px] leading-none font-bold tracking-[-0.03em] text-ink">
                Buppers
              </span>
            </div>
          </Link>

          {/* Desktop nav — hidden at ≤820px */}
          <nav className="flex items-center gap-[30px] max-[820px]:hidden">
            {links.map((l) => (
              <Link
                key={l.id}
                to={l.href}
                className={cn(
                  "relative pb-0.5 font-sans text-[15px] font-medium no-underline",
                  active === l.id ? "text-teal" : "text-ink-soft"
                )}
              >
                {l.label}
                {active === l.id ? (
                  <span className="absolute right-0 -bottom-6 left-0 block h-0.5 bg-teal" />
                ) : null}
              </Link>
            ))}
            <Link to="/order" className="no-underline">
              <Button
                size="sm"
                className="rounded-full border-none bg-teal px-4 text-[13.5px] font-semibold text-white hover:bg-teal-deep"
              >
                Order ahead
              </Button>
            </Link>
          </nav>

          {/* Mobile hamburger + Sheet drawer — visible at ≤820px */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hidden text-ink hover:bg-transparent max-[820px]:flex"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="top"
              className="border-t-0 border-b border-line bg-paper/[0.98] px-5 py-6 shadow-none"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>

              <div className="flex flex-col">
                {links.map((l) => (
                  <SheetClose key={l.id} asChild>
                    <Link
                      to={l.href}
                      className={cn(
                        "border-b border-line-soft py-3 font-sans text-base font-semibold no-underline first:border-t",
                        active === l.id ? "text-teal" : "text-ink-soft"
                      )}
                    >
                      {l.label}
                    </Link>
                  </SheetClose>
                ))}

                <SheetClose asChild>
                  <Link to="/order" className="mt-[14px] no-underline">
                    <Button className="h-auto w-full rounded-full border-none bg-teal px-[26px] py-[14px] text-base font-semibold text-white hover:bg-teal-deep">
                      Order ahead
                    </Button>
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {holiday ? <HolidayLights /> : null}
      </header>

      {/* Kept outside the header: its backdrop-filter would trap a fixed child */}
      {holiday ? <HolidaySnow /> : null}
    </>
  )
}
