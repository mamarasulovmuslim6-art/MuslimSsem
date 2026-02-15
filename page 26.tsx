"use client"

import { useAuth } from "@/lib/auth-context"
import { groups, calculateStudentPerformance, getStudentGrades, getStudentAttendance } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { User, Mail, Phone, Calendar, GraduationCap } from "lucide-react"

export default function StudentProfilePage() {
  const { user } = useAuth()
  if (!user) return null

  const group = groups.find((g) => g.id === user.groupId)
  const performance = calculateStudentPerformance(user.id)
  const grades = getStudentGrades(user.id)
  const attendance = getStudentAttendance(user.id)
  const avgGrade = grades.length > 0 ? Math.round(grades.reduce((s, g) => s + g.score, 0) / grades.length) : 0
  const attPercent = attendance.length > 0 ? Math.round((attendance.filter(a => a.status === "present").length / attendance.length) * 100) : 0

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Profil" />

      {/* Avatar & Name */}
      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-6">
          <Avatar className="h-20 w-20">
            <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
              {user.fullName.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">{user.fullName}</h2>
            {group && (
              <Badge variant="secondary" className="mt-2">{group.name} - {group.level}</Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Info */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{"To'liq ism"}</p>
              <p className="text-sm font-medium text-foreground">{user.fullName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Mail className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium text-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Phone className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Telefon</p>
              <p className="text-sm font-medium text-foreground">{user.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <GraduationCap className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Guruh</p>
              <p className="text-sm font-medium text-foreground">{group ? `${group.name} (${group.level})` : "Biriktirilmagan"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{"Ro'yxatdan o'tgan sana"}</p>
              <p className="text-sm font-medium text-foreground">{user.createdAt}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance */}
      <Card>
        <CardContent className="flex flex-col gap-4 p-5">
          <h3 className="font-semibold text-foreground">{"Ko'rsatkichlar"}</h3>
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-muted-foreground">{"O'rtacha baho"}</span>
              <span className="font-medium text-foreground">{avgGrade}%</span>
            </div>
            <Progress value={avgGrade} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-muted-foreground">Davomat</span>
              <span className="font-medium text-foreground">{attPercent}%</span>
            </div>
            <Progress value={attPercent} className="h-2" />
          </div>
          <div>
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="text-muted-foreground">Umumiy natija</span>
              <span className="font-bold text-primary">{performance}%</span>
            </div>
            <Progress value={performance} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
