"use client"

import { useAuth } from "@/lib/auth-context"
import { getGroupSchedule, groups, dayNames } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

export default function StudentSchedulePage() {
  const { user } = useAuth()
  if (!user) return null

  const group = groups.find((g) => g.id === user.groupId)
  const scheduleItems = group ? getGroupSchedule(group.id) : []

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dars jadvali" description={group ? `${group.name} guruhi jadvali` : "Jadval"} />

      {scheduleItems.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-muted-foreground">Dars jadvali hali kiritilmagan.</CardContent></Card>
      ) : (
        <div className="flex flex-col gap-3">
          {dayNames.map((day, index) => {
            const daySchedule = scheduleItems.filter((s) => s.dayOfWeek === index + 1)
            if (daySchedule.length === 0) return null
            return (
              <Card key={day}>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-foreground mb-3">{day}</h3>
                  <div className="flex flex-col gap-2">
                    {daySchedule.map((item) => (
                      <div key={item.id} className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
                        <div className="flex items-center gap-3">
                          <Clock className="h-4 w-4 text-primary" />
                          <span className="font-medium text-foreground text-sm">{item.topic || "Dars"}</span>
                        </div>
                        <Badge variant="outline" className="text-primary border-primary/30">
                          {item.startTime} - {item.endTime}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
