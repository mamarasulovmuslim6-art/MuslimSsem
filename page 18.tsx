"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BookOpen, ArrowLeft } from "lucide-react"
import { toast } from "sonner"

export default function RegisterPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState<"student" | "teacher">("student")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { register } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fullName || !email || !phone || !password || !confirmPassword) {
      toast.error("Barcha maydonlarni to'ldiring")
      return
    }
    if (password !== confirmPassword) {
      toast.error("Parollar mos kelmadi")
      return
    }
    setIsSubmitting(true)
    const success = await register({ fullName, email, phone, role })
    if (success) {
      toast.success("Muvaffaqiyatli ro'yxatdan o'tdingiz!")
      router.push(role === "teacher" ? "/teacher" : "/student")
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
            <CardTitle className="text-2xl font-bold text-foreground">{"Ro'yxatdan o'tish"}</CardTitle>
            <CardDescription className="text-muted-foreground">
              {"Yangi hisob yaratish uchun ma'lumotlarni kiriting"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="name" className="text-foreground">{"To'liq ism"}</Label>
                <Input id="name" placeholder="Ism Familiya" value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-11 rounded-xl" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-foreground">Email</Label>
                <Input id="email" type="email" placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded-xl" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone" className="text-foreground">Telefon raqam</Label>
                <Input id="phone" type="tel" placeholder="+998 90 123 45 67" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-11 rounded-xl" />
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-foreground">Rol</Label>
                <Select value={role} onValueChange={(v) => setRole(v as "student" | "teacher")}>
                  <SelectTrigger className="h-11 rounded-xl"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">{"O'quvchi"}</SelectItem>
                    <SelectItem value="teacher">{"O'qituvchi"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="text-foreground">Parol</Label>
                <Input id="password" type="password" placeholder="Parol kiriting" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 rounded-xl" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="confirm" className="text-foreground">Parolni tasdiqlang</Label>
                <Input id="confirm" type="password" placeholder="Parolni qayta kiriting" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-11 rounded-xl" />
              </div>
              <Button type="submit" disabled={isSubmitting} className="h-11 rounded-xl font-semibold mt-2 shadow-md shadow-primary/20">
                {isSubmitting ? "Yuborilmoqda..." : "Ro'yxatdan o'tish"}
              </Button>
            </form>
            <div className="mt-5 text-center text-sm text-muted-foreground">
              {"Hisobingiz bormi? "}
              <Link href="/login" className="font-medium text-primary hover:underline">Kirish</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
