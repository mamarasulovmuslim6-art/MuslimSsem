"use client"

import { schedule, groups, dayNames } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users } from "lucide-react"

const dayColors = [
  "border-l-primary",
  "border-l-accent",
  "border-l-chart-4",
  "border-l-chart-3",
  "border-l-chart-5",
  "border-l-muted-foreground",
  "border-l-muted-foreground",
]

export default function TeacherSchedulePage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dars jadvali" description="Barcha guruhlar uchun haftalik jadval" />

      {/* Week Overview */}
      <div className="flex flex-col gap-4">
        {dayNames.map((day, index) => {
          const daySchedule = schedule.filter((s) => s.dayOfWeek === index + 1)
          if (daySchedule.length === 0) return null
          return (
            <Card key={day}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <div className={`h-3 w-3 rounded-full bg-primary`} />
                  {day}
                  <Badge variant="secondary" className="ml-auto">{daySchedule.length} dars</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                {daySchedule.map((item) => {
                  const group = groups.find((g) => g.id === item.groupId)
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between rounded-lg border-l-4 ${dayColors[index]} bg-muted/50 p-3`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col">
                          <span className="font-medium text-foreground text-sm">{item.topic || "Dars"}</span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="h-3 w-3" /> {group?.name || "Noma'lum"} ({group?.level})
                          </span>
                        </div>
                      </div>
                      <Badge variant="outline" className="gap-1 text-primary border-primary/30 shrink-0">
                        <Clock className="h-3 w-3" />
                        {item.startTime} - {item.endTime}
                      </Badge>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Per-Group Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-foreground">Guruhlar bo'yicha jadval</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            {groups.map((group) => {
              const groupSchedule = schedule.filter((s) => s.groupId === group.id)
              return (
                <div key={group.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{group.name}</p>
                      <p className="text-xs text-muted-foreground">{group.level}</p>
                    </div>
                    <Badge variant="secondary">{groupSchedule.length} dars/hafta</Badge>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {groupSchedule.map((item) => (
                      <div key={item.id} className="rounded-lg bg-primary/5 px-3 py-1.5 text-xs">
                        <span className="font-medium text-foreground">{dayNames[item.dayOfWeek - 1]}</span>
                        <span className="text-muted-foreground"> {item.startTime}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
