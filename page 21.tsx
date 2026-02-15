"use client"

import { useAuth } from "@/lib/auth-context"
import { getStudentAttendance } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const statusConfig = {
  present: { label: "Keldi", color: "bg-primary/10 text-primary border-primary/20" },
  excused: { label: "Sababli", color: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20" },
  unexcused: { label: "Sababsiz", color: "bg-destructive/10 text-destructive border-destructive/20" },
}

export default function StudentAttendancePage() {
  const { user } = useAuth()
  if (!user) return null

  const records = getStudentAttendance(user.id)
  const presentCount = records.filter((r) => r.status === "present").length
  const excusedCount = records.filter((r) => r.status === "excused").length
  const unexcusedCount = records.filter((r) => r.status === "unexcused").length
  const percent = records.length > 0 ? Math.round((presentCount / records.length) * 100) : 0

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Davomat" description="Darsga qatnashish tarixi" />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-primary">{presentCount}</span>
            <span className="text-xs text-muted-foreground">Keldi</span>
          </CardContent>
        </Card>
        <Card className="border-yellow-500/20 bg-yellow-500/5">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{excusedCount}</span>
            <span className="text-xs text-muted-foreground">Sababli</span>
          </CardContent>
        </Card>
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="flex flex-col items-center p-4">
            <span className="text-2xl font-bold text-destructive">{unexcusedCount}</span>
            <span className="text-xs text-muted-foreground">Sababsiz</span>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="flex items-center justify-between p-4">
          <span className="text-sm text-muted-foreground">Umumiy davomat</span>
          <span className="text-2xl font-bold text-foreground">{percent}%</span>
        </CardContent>
      </Card>

      {/* Records */}
      <div className="flex flex-col gap-2">
        {records.sort((a, b) => b.date.localeCompare(a.date)).map((record) => {
          const config = statusConfig[record.status]
          return (
            <Card key={record.id}>
              <CardContent className="flex items-center justify-between p-3">
                <span className="text-sm font-medium text-foreground">{record.date}</span>
                <Badge variant="outline" className={config.color}>{config.label}</Badge>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
