"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem {...props}>
      <ThemeToggleScript />
      {children}
    </NextThemesProvider>
  )
}

// Client-side script to apply theme on mount
function ThemeToggleScript() {
  React.useEffect(() => {
    // Get saved theme from localStorage or use system preference
    const saved = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    const theme = saved || (prefersDark ? "dark" : "light")
    const html = document.documentElement

    if (theme === "dark") {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }
  }, [])

  return null
}
