"use client"

import { useAuth } from "@/lib/auth-context"
import {
  calculateStudentPerformance,
  getStudentGrades,
  getStudentAttendance,
  getStudentPayments,
  announcements,
  schedule,
  groups,
  dayNames,
} from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import {
  GraduationCap,
  CalendarCheck,
  CreditCard,
  TrendingUp,
  Megaphone,
  Clock,
  ChevronRight,
} from "lucide-react"

export default function StudentDashboard() {
  const { user } = useAuth()
  if (!user) return null

  const performance = calculateStudentPerformance(user.id)
  const studentGrades = getStudentGrades(user.id)
  const studentAttendance = getStudentAttendance(user.id)
  const studentPayments = getStudentPayments(user.id)
  const group = groups.find((g) => g.id === user.groupId)

  const avgGrade = studentGrades.length > 0
    ? Math.round(studentGrades.reduce((s, g) => s + g.score, 0) / studentGrades.length)
    : 0

  const attendancePercent = studentAttendance.length > 0
    ? Math.round((studentAttendance.filter((a) => a.status === "present").length / studentAttendance.length) * 100)
    : 0

  const unpaidCount = studentPayments.filter((p) => p.status !== "paid").length

  const today = new Date().getDay()
  const todaySchedule = group ? schedule.filter((s) => s.groupId === group.id && s.dayOfWeek === (today === 0 ? 7 : today)) : []

  const recentAnnouncements = announcements.slice(0, 2)

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Card */}
      <Card className="border-0 bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg">
        <CardContent className="p-6">
          <p className="text-sm opacity-80">Assalomu alaykum,</p>
          <h2 className="mt-1 text-2xl font-bold">{user.fullName}</h2>
          {group && (
            <Badge variant="secondary" className="mt-3 bg-primary-foreground/20 text-primary-foreground border-0">
              {group.name} - {group.level}
            </Badge>
          )}
        </CardContent>
      </Card>

      {/* Performance Ring */}
      <Card>
        <CardContent className="flex items-center gap-6 p-6">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <svg className="h-20 w-20 -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                strokeDasharray={`${performance}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-lg font-bold text-foreground">{performance}%</span>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Umumiy natija</p>
            <p className="text-2xl font-bold text-foreground">{performance >= 80 ? "A'lo" : performance >= 60 ? "Yaxshi" : "O'rta"}</p>
            <p className="text-xs text-muted-foreground mt-1">Baholar, davomat va uy vazifasi asosida</p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Link href="/student/grades">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xl font-bold text-foreground">{avgGrade}</span>
              <span className="text-xs text-muted-foreground">{"O'rtacha baho"}</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/student/attendance">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                <CalendarCheck className="h-5 w-5 text-accent" />
              </div>
              <span className="text-xl font-bold text-foreground">{attendancePercent}%</span>
              <span className="text-xs text-muted-foreground">Davomat</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/student/payments">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: unpaidCount > 0 ? "hsl(var(--destructive) / 0.1)" : "hsl(var(--primary) / 0.1)" }}>
                <CreditCard className="h-5 w-5" style={{ color: unpaidCount > 0 ? "hsl(var(--destructive))" : "hsl(var(--primary))" }} />
              </div>
              <span className="text-xl font-bold text-foreground">{unpaidCount}</span>
              <span className="text-xs text-muted-foreground">{"To'lanmagan"}</span>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Today's Schedule */}
      {todaySchedule.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
              <Clock className="h-4 w-4 text-primary" />
              Bugungi dars
            </div>
            {todaySchedule.map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl bg-muted/50 p-3">
                <div>
                  <p className="font-medium text-foreground">{s.topic}</p>
                  <p className="text-sm text-muted-foreground">{dayNames[s.dayOfWeek - 1]}</p>
                </div>
                <Badge variant="outline" className="text-primary border-primary/30">{s.startTime} - {s.endTime}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Recent Announcements */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-semibold text-foreground">
            <Megaphone className="h-4 w-4 text-primary" />
            {"So'nggi e'lonlar"}
          </h3>
          <Link href="/student/announcements" className="flex items-center gap-1 text-xs font-medium text-primary">
            Barchasi <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {recentAnnouncements.map((a) => (
            <Card key={a.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-4">
                <h4 className="font-medium text-foreground">{a.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{a.content}</p>
                <p className="mt-2 text-xs text-muted-foreground">{a.createdAt}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardContent className="p-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
            <TrendingUp className="h-4 w-4 text-primary" />
            {"O'sish ko'rsatkichlari"}
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Baholar</span>
                <span className="font-medium text-foreground">{avgGrade}%</span>
              </div>
              <Progress value={avgGrade} className="h-2" />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Davomat</span>
                <span className="font-medium text-foreground">{attendancePercent}%</span>
              </div>
              <Progress value={attendancePercent} className="h-2" />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Umumiy</span>
                <span className="font-medium text-foreground">{performance}%</span>
              </div>
              <Progress value={performance} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
