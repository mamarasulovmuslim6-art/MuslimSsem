"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, ArrowLeft, Mail } from "lucide-react"
import { toast } from "sonner"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      toast.error("Email manzilingizni kiriting")
      return
    }
    setSent(true)
    toast.success("Tiklash havolasi yuborildi!")
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-b from-primary/5 via-background to-background px-4 py-8">
      <div className="w-full max-w-sm animate-fade-in">
        <div className="mb-6 flex justify-start">
          <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
            <Link href="/login"><ArrowLeft className="mr-1 h-4 w-4" /> Orqaga</Link>
          </Button>
        </div>
        <Card className="border-border/50 shadow-xl shadow-primary/5">
          <CardHeader className="items-center text-center pb-4">
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-primary shadow-md">
              {sent ? <Mail className="h-7 w-7 text-primary-foreground" /> : <BookOpen className="h-7 w-7 text-primary-foreground" />}
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">
              {sent ? "Xabar yuborildi" : "Parolni tiklash"}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {sent
                ? "Email manzilingizga tiklash havolasi yuborildi. Pochtangizni tekshiring."
                : "Email manzilingizni kiriting va parolni tiklash havolasini oling"}
            </CardDescription>
          </CardHeader>
          {!sent && (
            <CardContent>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email" className="text-foreground">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl"
                  />
                </div>
                <Button type="submit" className="h-11 rounded-xl font-semibold mt-2 shadow-md shadow-primary/20">
                  Tiklash havolasini yuborish
                </Button>
              </form>
              <div className="mt-5 text-center text-sm text-muted-foreground">
                {"Eslab qoldingizmi? "}
                <Link href="/login" className="font-medium text-primary hover:underline">Kirish</Link>
              </div>
            </CardContent>
          )}
          {sent && (
            <CardContent>
              <Button asChild className="h-11 w-full rounded-xl font-semibold shadow-md shadow-primary/20">
                <Link href="/login">{"Kirish sahifasiga qaytish"}</Link>
              </Button>
            </CardContent>
          )}
        </Card>
      </div>
    </main>
  )
}
