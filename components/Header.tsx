"use client"

import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "./ThemeToggle"

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/icon.png"
            alt="Mysterio"
            width={32}
            height={32}
            className="rounded"
          />
          <span className="font-semibold text-lg text-foreground">Mysterio</span>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
