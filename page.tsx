"use client"

import { use } from "react"
import { groups, getStudentsByGroup, calculateStudentPerformance, getStudentGrades, getStudentAttendance } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import { Users, Clock, TrendingUp } from "lucide-react"

export default function GroupDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const group = groups.find((g) => g.id === id)

  if (!group) {
    return (
      <div>
        <PageHeader title="Guruh topilmadi" backHref="/teacher/groups" />
        <Card><CardContent className="p-8 text-center text-muted-foreground">Bu guruh mavjud emas.</CardContent></Card>
      </div>
    )
  }

  const students = getStudentsByGroup(group.id)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={group.name} description={`${group.level} | ${group.schedule}`} backHref="/teacher/groups" />

      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="flex flex-col items-center gap-1 p-4">
            <Users className="h-5 w-5 text-primary" />
            <span className="text-2xl font-bold text-foreground">{students.length}</span>
            <span className="text-xs text-muted-foreground">{"O'quvchilar"}</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center gap-1 p-4">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-sm font-bold text-foreground text-center">{group.schedule}</span>
            <span className="text-xs text-muted-foreground">Jadval</span>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center gap-1 p-4">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span className="text-2xl font-bold text-foreground">
              {students.length > 0
                ? Math.round(students.reduce((s, st) => s + calculateStudentPerformance(st.id), 0) / students.length)
                : 0}%
            </span>
            <span className="text-xs text-muted-foreground">Natija</span>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-semibold text-foreground">{"O'quvchilar ro'yxati"}</h3>
        {students.map((student, index) => {
          const performance = calculateStudentPerformance(student.id)
          const grds = getStudentGrades(student.id)
          const avgGrade = grds.length > 0 ? Math.round(grds.reduce((s, g) => s + g.score, 0) / grds.length) : 0
          const att = getStudentAttendance(student.id)
          const attPercent = att.length > 0 ? Math.round((att.filter(a => a.status === "present").length / att.length) * 100) : 0

          return (
            <Link key={student.id} href={`/teacher/students/${student.id}`}>
              <Card className="transition-all hover:shadow-md hover:border-primary/30">
                <CardContent className="flex items-center gap-4 p-4">
                  <span className="text-sm font-bold text-muted-foreground w-6 text-center">{index + 1}</span>
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {student.fullName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">{student.fullName}</p>
                    <p className="text-xs text-muted-foreground">{student.phone}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 text-xs">
                    <div className="text-center">
                      <p className="font-bold text-sm text-foreground">{avgGrade}</p>
                      <p className="text-muted-foreground">Baho</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-sm text-foreground">{attPercent}%</p>
                      <p className="text-muted-foreground">Dav.</p>
                    </div>
                    <Badge variant={performance >= 80 ? "default" : performance >= 60 ? "secondary" : "destructive"} className="text-xs">
                      {performance}%
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
