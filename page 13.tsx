"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Shield, Bell, Lock, Globe, Save, AlertTriangle } from "lucide-react"
import { toast } from "sonner"

export default function TeacherSettingsPage() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState(true)
  const [emailNotif, setEmailNotif] = useState(true)
  const [autoGrade, setAutoGrade] = useState(false)
  const [paymentReminder, setPaymentReminder] = useState(true)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  if (!user) return null

  const handleSaveNotifications = () => {
    toast.success("Bildirishnoma sozlamalari saqlandi!")
  }

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Barcha maydonlarni to'ldiring")
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error("Yangi parollar mos kelmadi")
      return
    }
    if (newPassword.length < 6) {
      toast.error("Parol kamida 6 ta belgidan iborat bo'lishi kerak")
      return
    }
    toast.success("Parol muvaffaqiyatli o'zgartirildi!")
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Sozlamalar" description="Platforma sozlamalarini boshqaring" />

      {/* Account Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Shield className="h-4 w-4 text-primary" />
            Hisob ma'lumotlari
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Ism</span>
              <span className="font-medium text-foreground">{user.fullName}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Email</span>
              <span className="font-medium text-foreground">{user.email}</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Rol</span>
              <span className="font-medium text-primary">
                {user.id === "admin-1" ? "Administrator" : "O'qituvchi"}
              </span>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Til</span>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">{"O'zbek"}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Bell className="h-4 w-4 text-primary" />
            Bildirishnomalar
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Push bildirishnomalar</p>
              <p className="text-xs text-muted-foreground">Yangiliklar haqida xabar olish</p>
            </div>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Email xabarnomalar</p>
              <p className="text-xs text-muted-foreground">Muhim yangiliklar emailga yuborilsin</p>
            </div>
            <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">{"To'lov eslatmalari"}</p>
              <p className="text-xs text-muted-foreground">{"To'lanmagan to'lovlar haqida eslatish"}</p>
            </div>
            <Switch checked={paymentReminder} onCheckedChange={setPaymentReminder} />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Avtomatik baholash</p>
              <p className="text-xs text-muted-foreground">Uy vazifalarini avtomatik baholash</p>
            </div>
            <Switch checked={autoGrade} onCheckedChange={setAutoGrade} />
          </div>
          <Button onClick={handleSaveNotifications} size="sm" className="mt-2 w-fit gap-2 rounded-xl">
            <Save className="h-4 w-4" /> Saqlash
          </Button>
        </CardContent>
      </Card>

      {/* Change Password */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Lock className="h-4 w-4 text-primary" />
            {"Parolni o'zgartirish"}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label>Joriy parol</Label>
            <Input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Joriy parolingiz"
              className="rounded-xl"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Yangi parol</Label>
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Yangi parol"
              className="rounded-xl"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Yangi parolni tasdiqlang</Label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Yangi parolni qayta kiriting"
              className="rounded-xl"
            />
          </div>
          <Button onClick={handleChangePassword} size="sm" className="w-fit gap-2 rounded-xl">
            <Lock className="h-4 w-4" /> {"O'zgartirish"}
          </Button>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/30">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold text-destructive">
            <AlertTriangle className="h-4 w-4" />
            Xavfli zona
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            {"Barcha ma'lumotlarni o'chirish qaytarib bo'lmaydi. Ehtiyot bo'ling."}
          </p>
          <Button
            variant="destructive"
            size="sm"
            className="w-fit rounded-xl"
            onClick={() => toast.error("Bu funksiya hozircha faol emas")}
          >
            {"Barcha ma'lumotlarni o'chirish"}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
