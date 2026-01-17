"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 h-12 w-12 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 bg-card/80 backdrop-blur-sm shadow-lg hover:shadow-xl border-2"
      aria-label="Cambiar tema"
    >
      {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  )
}
