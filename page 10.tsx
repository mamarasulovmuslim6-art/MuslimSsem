"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, Calendar, Shield, Save } from "lucide-react"
import { toast } from "sonner"

export default function TeacherProfilePage() {
  const { user } = useAuth()
  const [fullName, setFullName] = useState(user?.fullName || "")
  const [phone, setPhone] = useState(user?.phone || "")
  const [bio, setBio] = useState(user?.bio || "")
  const [isEditing, setIsEditing] = useState(false)

  if (!user) return null

  const initials = user.fullName.split(" ").map(n => n[0]).join("")

  const handleSave = () => {
    toast.success("Profil muvaffaqiyatli yangilandi!")
    setIsEditing(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Profil" description="Shaxsiy ma'lumotlaringizni boshqaring" />

      {/* Profile Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <Avatar className="h-20 w-20 shrink-0">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-foreground">{user.fullName}</h2>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-2 sm:justify-start">
                <Badge className="bg-primary/10 text-primary border-0">
                  <Shield className="mr-1 h-3 w-3" />
                  {user.id === "admin-1" ? "Administrator" : "O'qituvchi"}
                </Badge>
                {user.id === "admin-1" && (
                  <Badge variant="secondary">To'liq huquq</Badge>
                )}
              </div>
              <div className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                <span className="flex items-center gap-2 justify-center sm:justify-start">
                  <Mail className="h-4 w-4" /> {user.email}
                </span>
                <span className="flex items-center gap-2 justify-center sm:justify-start">
                  <Phone className="h-4 w-4" /> {user.phone}
                </span>
                <span className="flex items-center gap-2 justify-center sm:justify-start">
                  <Calendar className="h-4 w-4" /> {"Ro'yxatdan o'tgan: "}{user.createdAt}
                </span>
              </div>
            </div>
            <Button
              variant={isEditing ? "default" : "outline"}
              size="sm"
              className="rounded-xl shrink-0"
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            >
              {isEditing ? <><Save className="mr-1 h-4 w-4" /> Saqlash</> : "Tahrirlash"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      {isEditing && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-foreground">{"Ma'lumotlarni tahrirlash"}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label>To'liq ism</Label>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} className="rounded-xl" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Telefon</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-xl" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Bio</Label>
              <Textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="rounded-xl" />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleSave} className="rounded-xl gap-2">
                <Save className="h-4 w-4" /> Saqlash
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)} className="rounded-xl">
                Bekor qilish
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bio */}
      {!isEditing && user.bio && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-foreground">Bio</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">{user.bio}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
