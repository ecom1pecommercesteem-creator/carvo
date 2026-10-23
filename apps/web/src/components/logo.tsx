import { cn } from "@workspace/ui/lib/utils"

// -b = black artwork (light backgrounds), -w = white artwork (dark backgrounds).
// `inverted` is for use on a filled primary surface, where the colors flip.
export function Logo({
  variant = "full",
  inverted = false,
  className,
}: {
  variant?: "full" | "icon"
  inverted?: boolean
  className?: string
}) {
  const name = variant === "full" ? "logo" : "favicon"
  const base = import.meta.env.BASE_URL
  const onLight = inverted ? "w" : "b"
  const onDark = inverted ? "b" : "w"

  return (
    <>
      <img
        src={`${base}${name}-${onLight}.png`}
        alt="Carvo"
        className={cn("dark:hidden", className)}
      />
      <img
        src={`${base}${name}-${onDark}.png`}
        alt=""
        aria-hidden="true"
        className={cn("hidden dark:block", className)}
      />
    </>
  )
}
