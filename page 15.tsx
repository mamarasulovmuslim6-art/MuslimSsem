"use client"

import { use } from "react"
import { users, groups, getStudentGrades, getStudentAttendance, getStudentPayments, calculateStudentPerformance } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const student = users.find((u) => u.id === id)

  if (!student) {
    return (
      <div>
        <PageHeader title="O'quvchi topilmadi" backHref="/teacher/students" />
        <Card><CardContent className="p-8 text-center text-muted-foreground">Bu {"o'quvchi"} mavjud emas.</CardContent></Card>
      </div>
    )
  }

  const group = groups.find((g) => g.id === student.groupId)
  const grades = getStudentGrades(student.id)
  const attendance = getStudentAttendance(student.id)
  const payments = getStudentPayments(student.id)
  const performance = calculateStudentPerformance(student.id)
  const avgGrade = grades.length > 0 ? Math.round(grades.reduce((s, g) => s + g.score, 0) / grades.length) : 0
  const attPercent = attendance.length > 0 ? Math.round((attendance.filter(a => a.status === "present").length / attendance.length) * 100) : 0

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={student.fullName} backHref="/teacher/students" />

      {/* Profile Card */}
      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
              {student.fullName.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg font-bold text-foreground">{student.fullName}</h2>
            <p className="text-sm text-muted-foreground">{student.email} | {student.phone}</p>
            {group && <Badge variant="secondary" className="mt-1">{group.name} - {group.level}</Badge>}
          </div>
        </CardContent>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-primary">{performance}%</span>
            <span className="text-xs text-muted-foreground">Umumiy</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-foreground">{avgGrade}</span>
            <span className="text-xs text-muted-foreground">Baho</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-foreground">{attPercent}%</span>
            <span className="text-xs text-muted-foreground">Davomat</span>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="grades">
        <TabsList className="w-full">
          <TabsTrigger value="grades" className="flex-1">Baholar</TabsTrigger>
          <TabsTrigger value="attendance" className="flex-1">Davomat</TabsTrigger>
          <TabsTrigger value="payments" className="flex-1">{"To'lovlar"}</TabsTrigger>
        </TabsList>

        <TabsContent value="grades" className="mt-4 flex flex-col gap-2">
          {grades.map((g) => (
            <Card key={g.id}>
              <CardContent className="flex items-center justify-between p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{g.topic}</p>
                  <p className="text-xs text-muted-foreground">{g.date}</p>
                </div>
                <span className={`text-lg font-bold ${g.score >= 80 ? "text-primary" : g.score >= 60 ? "text-foreground" : "text-destructive"}`}>
                  {g.score}/{g.maxScore}
                </span>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="attendance" className="mt-4 flex flex-col gap-2">
          {attendance.sort((a, b) => b.date.localeCompare(a.date)).map((a) => (
            <Card key={a.id}>
              <CardContent className="flex items-center justify-between p-3">
                <span className="text-sm text-foreground">{a.date}</span>
                <Badge variant={a.status === "present" ? "default" : a.status === "excused" ? "secondary" : "destructive"}>
                  {a.status === "present" ? "Keldi" : a.status === "excused" ? "Sababli" : "Sababsiz"}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="payments" className="mt-4 flex flex-col gap-2">
          {payments.map((p) => (
            <Card key={p.id}>
              <CardContent className="flex items-center justify-between p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{p.month} {p.year}</p>
                  <p className="text-xs text-muted-foreground">{p.amount.toLocaleString()} {"so'm"}</p>
                </div>
                <Badge variant={p.status === "paid" ? "default" : p.status === "pending" ? "secondary" : "destructive"}>
                  {p.status === "paid" ? "To'langan" : p.status === "pending" ? "Kutilmoqda" : "To'lanmagan"}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
