"use client"

import { useState, useEffect } from "react"

export function useRandomColor() {
  const [color, setColor] = useState("")

  useEffect(() => {
    // Array of dark, rich colors for backgrounds
    const colors = [
      "#1E293B", // Slate 800
      "#1E3A8A", // Blue 900
      "#312E81", // Indigo 900
      "#4C1D95", // Violet 900
      "#701A75", // Pink 900
      "#7E22CE", // Purple 800
      "#0F766E", // Teal 800
      "#065F46", // Emerald 800
      "#134E4A", // Teal 900
      "#3F6212", // Lime 800
    ]

    // Select a random color from the array
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    setColor(randomColor)
  }, [])

  return color
}
