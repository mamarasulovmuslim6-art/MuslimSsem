"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Eye, EyeOff, ArrowLeft } from "lucide-react"
import { toast } from "sonner"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error("Barcha maydonlarni to'ldiring")
      return
    }
    setIsSubmitting(true)
    const success = await login(email, password)
    if (success) {
      toast.success("Muvaffaqiyatli kirdingiz!")
      const user = JSON.parse(localStorage.getItem("muslim-ssem-user") || "{}")
      router.push(user.role === "teacher" ? "/teacher" : "/student")
    } else {
      toast.error("Email yoki parol noto'g'ri")
    }
    setIsSubmitting(false)
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-b from-primary/5 via-background to-background px-4 py-8">
      <div className="w-full max-w-sm animate-fade-in">
        <div className="mb-6 flex justify-start">
          <Button variant="ghost" size="sm" asChild className="text-muted-foreground">
            <Link href="/"><ArrowLeft className="mr-1 h-4 w-4" /> Orqaga</Link>
          </Button>
        </div>
        <Card className="border-border/50 shadow-xl shadow-primary/5">
          <CardHeader className="items-center text-center pb-4">
            <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-primary shadow-md">
              <BookOpen className="h-7 w-7 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-bold text-foreground">Kirish</CardTitle>
            <CardDescription className="text-muted-foreground">
              {"Hisobingizga kirish uchun ma'lumotlarni kiriting"}
            </CardDescription>
          </CardHeader>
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
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-foreground">Parol</Label>
                  <Link href="/forgot-password" className="text-xs text-primary hover:underline">
                    {"Parolni unutdingizmi?"}
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Parolingizni kiriting"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 rounded-xl pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" disabled={isSubmitting} className="h-11 rounded-xl font-semibold mt-2 shadow-md shadow-primary/20">
                {isSubmitting ? "Kirish..." : "Kirish"}
              </Button>
            </form>
            <div className="mt-5 text-center text-sm text-muted-foreground">
              {"Hisobingiz yo'qmi? "}
              <Link href="/register" className="font-medium text-primary hover:underline">
                {"Ro'yxatdan o'ting"}
              </Link>
            </div>
            <div className="mt-4 rounded-lg border border-dashed border-border bg-muted/50 p-3 text-xs text-muted-foreground">
              <p className="font-medium mb-1 text-foreground">Kirish uchun:</p>
              <p className="font-semibold text-primary">Admin: mamarasulovmuslim6@gmail.com</p>
              <p>Parol: ****** (haqiqiy parol kerak)</p>
              <div className="my-1 border-t border-border" />
              <p className="font-medium mb-0.5 text-foreground">Test foydalanuvchilar:</p>
              <p>{"O'qituvchi: teacher@test.com"}</p>
              <p>{"O'quvchi: student@test.com"}</p>
              <p>Parol: istalgan</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
