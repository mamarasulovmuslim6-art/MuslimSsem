"use client"

import { groups, getStudentsByGroup, calculateStudentPerformance } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Users, ChevronRight, Plus, Clock } from "lucide-react"
import { toast } from "sonner"

export default function TeacherGroupsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Guruhlar"
        description="Barcha guruhlarni boshqaring"
        actions={
          <Button size="sm" className="rounded-xl gap-2" onClick={() => toast.info("Yangi guruh yaratish (demo)")}>
            <Plus className="h-4 w-4" /> Yangi guruh
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => {
          const students = getStudentsByGroup(group.id)
          const avgPerf = students.length > 0
            ? Math.round(students.reduce((s, st) => s + calculateStudentPerformance(st.id), 0) / students.length)
            : 0

          return (
            <Link key={group.id} href={`/teacher/groups/${group.id}`}>
              <Card className="h-full transition-all hover:shadow-md hover:border-primary/30">
                <CardContent className="flex flex-col gap-4 p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{group.name}</h3>
                    <Badge variant="secondary" className="mt-1">{group.level}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {students.length}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {group.schedule}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-muted/50 p-2 text-sm">
                    <span className="text-muted-foreground">{"O'rtacha natija"}</span>
                    <span className="font-bold text-primary">{avgPerf}%</span>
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
