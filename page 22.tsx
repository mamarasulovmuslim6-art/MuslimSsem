"use client"

import { useAuth } from "@/lib/auth-context"
import { getStudentGrades } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function StudentGradesPage() {
  const { user } = useAuth()
  if (!user) return null

  const grades = getStudentGrades(user.id)
  const avg = grades.length > 0 ? Math.round(grades.reduce((s, g) => s + g.score, 0) / grades.length) : 0

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Baholar" description="Barcha darslar bo'yicha baholaringiz" />

      <Card className="border-0 bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="flex items-center justify-between p-6">
          <div>
            <p className="text-sm text-muted-foreground">{"O'rtacha baho"}</p>
            <p className="text-3xl font-bold text-foreground">{avg}</p>
          </div>
          <Badge variant={avg >= 80 ? "default" : avg >= 60 ? "secondary" : "destructive"} className="text-base px-4 py-1.5">
            {avg >= 90 ? "A'lo" : avg >= 80 ? "Yaxshi" : avg >= 60 ? "O'rta" : "Qoniqarsiz"}
          </Badge>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        {grades.map((grade) => (
          <Card key={grade.id} className="transition-shadow hover:shadow-md">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{grade.topic}</p>
                <p className="text-sm text-muted-foreground">{grade.date}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className={`text-xl font-bold ${grade.score >= 80 ? "text-primary" : grade.score >= 60 ? "text-foreground" : "text-destructive"}`}>
                  {grade.score}
                </span>
                <span className="text-sm text-muted-foreground">/ {grade.maxScore}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
