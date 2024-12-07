/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Button } from "@/components/ui/button"
import downloadGame from "@/lib/downloadGame"
import { cn } from "@/lib/utils"
import { Download } from "lucide-react"
import { useState } from "react"

export default function DownloadGameButton(props: any) {
  const { gameContent } = props
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Button
      variant="outline"
      className={cn(
        "relative overflow-hidden transition-all duration-300 ease-in-out",
        isHovered ? "w-36" : "w-12"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => downloadGame(gameContent)}
    >
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
          isHovered ? "opacity-0 scale-90" : "opacity-100 scale-100"
        )}
      >
        <Download className="h-4 w-4" />
      </span>
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
        )}
      >
        <Download className="h-4 w-4 mr-2" />
        Download
      </span>
    </Button>
  )
}
