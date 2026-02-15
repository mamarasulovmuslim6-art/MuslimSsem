"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"

export function LandingHero() {
  return (
    <div className="flex flex-col items-center gap-8 text-center animate-fade-in">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/25">
        <BookOpen className="h-10 w-10 text-primary-foreground" />
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
          MUSLIM SSEM
        </h1>
        <p className="text-lg text-muted-foreground sm:text-xl text-pretty max-w-md">
          {"Koreya tilini professional tarzda o'rganing"}
        </p>
      </div>

      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        {"Darslar, baholar, davomat va to'lovlarni qulay tarzda boshqaring. O'qituvchi va o'quvchilar uchun yagona platforma."}
      </p>

      <div className="flex w-full max-w-xs flex-col gap-3">
        <Button asChild size="lg" className="w-full text-base font-semibold h-12 rounded-xl shadow-md shadow-primary/20">
          <Link href="/login">Kirish</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className="w-full text-base font-semibold h-12 rounded-xl border-primary/30 text-primary hover:bg-primary/5"
        >
          <Link href="/register">{"Ro'yxatdan o'tish"}</Link>
        </Button>
      </div>
    </div>
  )
}
