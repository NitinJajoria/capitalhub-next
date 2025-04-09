"use client"

import { createContext, useContext, useEffect, useState } from "react"

const ThemeContext = createContext({ theme: "dark", setTheme: () => null })

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark")

  // Initialize theme on mount - always default to dark
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "dark"
    setTheme(storedTheme)
    document.documentElement.classList.toggle("dark", storedTheme === "dark")
    document.documentElement.classList.toggle("light", storedTheme === "light")

    // Ensure dark is the default by adding the class to html
    if (!document.documentElement.classList.contains("dark") && !document.documentElement.classList.contains("light")) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  // Update theme when it changes
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
    document.documentElement.classList.toggle("light", newTheme === "light")
  }

  return <ThemeContext.Provider value={{ theme, setTheme: handleThemeChange }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}

