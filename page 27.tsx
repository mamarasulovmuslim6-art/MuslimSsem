"use client"

import { useAuth } from "@/lib/auth-context"
import { getTopStudents } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy } from "lucide-react"

const medalColors = ["text-yellow-500", "text-muted-foreground", "text-amber-700"]

export default function StudentRankingsPage() {
  const { user } = useAuth()
  const topStudents = getTopStudents(10)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Reyting" description="TOP 10 eng yaxshi o'quvchilar" />

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-3">
        {topStudents.slice(0, 3).map((student, i) => {
          const order = [1, 0, 2]
          const s = topStudents[order[i]]
          const rank = order[i] + 1
          return (
            <Card key={s.studentId} className={`text-center ${rank === 1 ? "border-yellow-500/30 bg-yellow-500/5 ring-1 ring-yellow-500/20" : ""}`}>
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <Trophy className={`h-6 w-6 ${medalColors[rank - 1]}`} />
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                    {s.fullName.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-xs font-medium text-foreground line-clamp-1">{s.fullName}</p>
                  <p className="text-xs text-muted-foreground">{s.groupName}</p>
                </div>
                <Badge variant={rank === 1 ? "default" : "secondary"} className="text-sm font-bold">{s.score}%</Badge>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Full List */}
      <div className="flex flex-col gap-2">
        {topStudents.map((student, index) => (
          <Card key={student.studentId} className={`transition-shadow hover:shadow-md ${student.studentId === user?.id ? "ring-1 ring-primary" : ""}`}>
            <CardContent className="flex items-center gap-4 p-4">
              <span className={`w-8 text-center text-lg font-bold ${index < 3 ? medalColors[index] : "text-muted-foreground"}`}>
                {index + 1}
              </span>
              <Avatar className="h-9 w-9 shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                  {student.fullName.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm truncate">
                  {student.fullName}
                  {student.studentId === user?.id && <Badge variant="outline" className="ml-2 text-xs">Siz</Badge>}
                </p>
                <p className="text-xs text-muted-foreground">{student.groupName}</p>
              </div>
              <span className="text-lg font-bold text-primary">{student.score}%</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
