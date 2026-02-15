"use client"

import { useAuth } from "@/lib/auth-context"
import { groups, getStudentsByGroup, calculateStudentPerformance, getStudentAttendance, getStudentGrades } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Users } from "lucide-react"

export default function StudentGroupPage() {
  const { user } = useAuth()
  if (!user) return null

  const group = groups.find((g) => g.id === user.groupId)
  if (!group) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Guruhim" />
        <Card><CardContent className="p-8 text-center text-muted-foreground">Siz hali hech qaysi guruhga biriktirilmagansiz.</CardContent></Card>
      </div>
    )
  }

  const students = getStudentsByGroup(group.id)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Guruhim" description={`${group.name} - ${group.level}`} />

      <Card className="bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-foreground">{group.name}</h3>
            <p className="text-sm text-muted-foreground">{group.level} | {group.schedule}</p>
            <p className="text-sm text-muted-foreground">{students.length} ta {"o'quvchi"}</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        {students.map((student, index) => {
          const performance = calculateStudentPerformance(student.id)
          const att = getStudentAttendance(student.id)
          const attPercent = att.length > 0 ? Math.round((att.filter(a => a.status === "present").length / att.length) * 100) : 0
          const grds = getStudentGrades(student.id)
          const avgGrade = grds.length > 0 ? Math.round(grds.reduce((s, g) => s + g.score, 0) / grds.length) : 0

          return (
            <Card key={student.id} className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="text-sm font-bold text-muted-foreground w-6 text-center">{index + 1}</span>
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {student.fullName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate text-sm">
                      {student.fullName}
                      {student.id === user.id && <Badge variant="outline" className="ml-2 text-xs">Siz</Badge>}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0 text-xs text-muted-foreground">
                  <div className="text-center">
                    <p className="font-bold text-sm text-foreground">{avgGrade}</p>
                    <p>Baho</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-sm text-foreground">{attPercent}%</p>
                    <p>Davomat</p>
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-sm text-primary">{performance}%</p>
                    <p>Natija</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
