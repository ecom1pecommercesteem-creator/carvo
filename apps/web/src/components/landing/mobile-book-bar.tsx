"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"

export function MobileBookBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t bg-background/90 p-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
    >
      <a
        href="#home"
        className={`${buttonVariants({ size: "lg" })} h-11 w-full gap-2 !rounded-full`}
      >
        Book a car
        <ArrowRight className="size-4" />
      </a>
    </div>
  )
}
