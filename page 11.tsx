"use client"

import { getTopStudents, groups } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Medal, Award } from "lucide-react"

const medalIcons = [Trophy, Medal, Award]
const medalColors = ["text-yellow-500", "text-muted-foreground", "text-amber-700"]
const medalBg = ["bg-yellow-500/10", "bg-muted", "bg-amber-700/10"]

export default function TeacherRankingsPage() {
  const topStudents = getTopStudents(12)

  const groupRankings = groups.map((g) => {
    const groupStudents = topStudents.filter((s) => s.groupName === g.name)
    const avg = groupStudents.length > 0
      ? Math.round(groupStudents.reduce((sum, s) => sum + s.score, 0) / groupStudents.length)
      : 0
    return { name: g.name, level: g.level, avg, count: groupStudents.length }
  }).sort((a, b) => b.avg - a.avg)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Reyting" description="O'quvchilar va guruhlar reytingi" />

      {/* Group Rankings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-foreground">Guruhlar reytingi</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {groupRankings.map((g, i) => (
            <div key={g.name} className="flex items-center gap-4">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${i < 3 ? medalBg[i] + " " + medalColors[i] : "bg-muted text-muted-foreground"}`}>
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-foreground">{g.name} <span className="text-muted-foreground font-normal">({g.level})</span></p>
                  <span className="text-sm font-bold text-primary">{g.avg}%</span>
                </div>
                <Progress value={g.avg} className="h-2" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-3">
        {[1, 0, 2].map((order, i) => {
          const s = topStudents[order]
          if (!s) return null
          const rank = order + 1
          const Icon = medalIcons[rank - 1]
          return (
            <Card key={s.studentId} className={`text-center ${rank === 1 ? "border-yellow-500/30 bg-yellow-500/5 ring-1 ring-yellow-500/20" : ""}`}>
              <CardContent className="flex flex-col items-center gap-2 p-4">
                <Icon className={`h-6 w-6 ${medalColors[rank - 1]}`} />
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

      {/* Full Rankings Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-foreground">{"Barcha o'quvchilar reytingi"}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {topStudents.map((student, index) => (
            <div key={student.studentId} className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-muted/50">
              <span className={`w-8 text-center text-lg font-bold ${index < 3 ? medalColors[index] : "text-muted-foreground"}`}>
                {index + 1}
              </span>
              <Avatar className="h-9 w-9 shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                  {student.fullName.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm truncate">{student.fullName}</p>
                <p className="text-xs text-muted-foreground">{student.groupName}</p>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={student.score} className="h-2 w-16 hidden sm:block" />
                <span className="text-lg font-bold text-primary w-12 text-right">{student.score}%</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
