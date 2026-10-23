import { Suspense } from "react"
import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import appCss from "@workspace/ui/globals.css?url"

import { ThemeProvider } from "@workspace/ui/components/theme-provider"
import { PageLoader } from "@/components/page-loader"

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem("theme") || "system";
    var isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "Carvo",
      },
      {
        name: "description",
        content:
          "Carvo — car rental made simple. Browse the fleet, book in minutes and manage every rental from one dashboard.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        type: "image/png",
        href: `${import.meta.env.BASE_URL}favicon-b.png`,
        media: "(prefers-color-scheme: light)",
      },
      {
        rel: "icon",
        type: "image/png",
        href: `${import.meta.env.BASE_URL}favicon-w.png`,
        media: "(prefers-color-scheme: dark)",
      },
    ],
  }),

  notFoundComponent: () => (
    <main className="container mx-auto p-4 pt-16">
      <h1>404</h1>
      <p>The requested page could not be found.</p>
    </main>
  ),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>

      <body>
        <ThemeProvider>
          <Suspense fallback={<PageLoader />}>
            {children}
          </Suspense>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}