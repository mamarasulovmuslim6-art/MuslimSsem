"use client"

import { useAuth } from "@/lib/auth-context"
import { groups, getGroupHomework, homeworkSubmissions } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Clock, Upload } from "lucide-react"
import { toast } from "sonner"

export default function StudentHomeworkPage() {
  const { user } = useAuth()
  if (!user) return null

  const group = groups.find((g) => g.id === user.groupId)
  const assignments = group ? getGroupHomework(group.id) : []

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Uy vazifasi" description="Berilgan uy vazifalari" />

      {assignments.length === 0 ? (
        <Card><CardContent className="p-8 text-center text-muted-foreground">Hozircha uy vazifasi yo'q.</CardContent></Card>
      ) : (
        <div className="flex flex-col gap-4">
          {assignments.map((hw) => {
            const submission = homeworkSubmissions.find(
              (s) => s.assignmentId === hw.id && s.studentId === user.id
            )
            const isSubmitted = !!submission
            const isPastDue = new Date(hw.dueDate) < new Date() && !isSubmitted

            return (
              <Card key={hw.id} className="transition-shadow hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-foreground">{hw.title}</h3>
                    {isSubmitted ? (
                      <Badge className="gap-1 shrink-0 bg-primary/10 text-primary border-0">
                        <CheckCircle2 className="h-3 w-3" /> Topshirildi
                      </Badge>
                    ) : isPastDue ? (
                      <Badge variant="destructive" className="shrink-0">Muddati o'tgan</Badge>
                    ) : (
                      <Badge variant="secondary" className="gap-1 shrink-0">
                        <Clock className="h-3 w-3" /> Kutilmoqda
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{hw.description}</p>
                  <p className="mt-2 text-xs text-muted-foreground">Muddat: {hw.dueDate}</p>

                  {submission && submission.grade && (
                    <div className="mt-3 rounded-lg bg-muted/50 p-3">
                      <p className="text-sm"><span className="text-muted-foreground">Baho: </span><span className="font-bold text-primary">{submission.grade}</span></p>
                      {submission.feedback && (
                        <p className="text-sm mt-1"><span className="text-muted-foreground">Izoh: </span><span className="text-foreground">{submission.feedback}</span></p>
                      )}
                    </div>
                  )}

                  {!isSubmitted && !isPastDue && (
                    <Button
                      size="sm"
                      className="mt-4 gap-2 rounded-xl"
                      onClick={() => toast.success("Uy vazifasi topshirildi!")}
                    >
                      <Upload className="h-4 w-4" /> Topshirish
                    </Button>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
