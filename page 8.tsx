"use client"

import { useState } from "react"
import { groups, homeworkAssignments as initialHw, homeworkSubmissions, users } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Plus, FileText, CheckCircle2, Clock, XCircle } from "lucide-react"
import { toast } from "sonner"
import type { HomeworkAssignment } from "@/lib/types"

export default function TeacherHomeworkPage() {
  const [homework, setHomework] = useState<HomeworkAssignment[]>(initialHw)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [groupId, setGroupId] = useState("")
  const [dueDate, setDueDate] = useState("")

  const handleCreate = () => {
    if (!title.trim() || !description.trim() || !groupId || !dueDate) {
      toast.error("Barcha maydonlarni to'ldiring")
      return
    }
    const newHw: HomeworkAssignment = {
      id: `hw-${Date.now()}`,
      groupId,
      title: title.trim(),
      description: description.trim(),
      dueDate,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setHomework([newHw, ...homework])
    setTitle("")
    setDescription("")
    setGroupId("")
    setDueDate("")
    setOpen(false)
    toast.success("Uy vazifasi yaratildi!")
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Uy vazifasi"
        description="Uy vazifalarini yaratish va tekshirish"
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-2 rounded-xl">
                <Plus className="h-4 w-4" /> Yangi vazifa
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Yangi uy vazifasi</DialogTitle>
              </DialogHeader>
              <div className="flex flex-col gap-4 mt-4">
                <div className="flex flex-col gap-2">
                  <Label>Guruh</Label>
                  <Select value={groupId} onValueChange={setGroupId}>
                    <SelectTrigger className="rounded-xl"><SelectValue placeholder="Guruhni tanlang" /></SelectTrigger>
                    <SelectContent>
                      {groups.map((g) => (
                        <SelectItem key={g.id} value={g.id}>{g.name} ({g.level})</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Sarlavha</Label>
                  <Input placeholder="Vazifa nomi" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Tavsif</Label>
                  <Textarea placeholder="Vazifa haqida..." value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="rounded-xl" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Muddat</Label>
                  <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="rounded-xl" />
                </div>
                <Button onClick={handleCreate} className="rounded-xl">Yaratish</Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="all">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="all">Hammasi</TabsTrigger>
          {groups.map((g) => (
            <TabsTrigger key={g.id} value={g.id}>{g.name}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="mt-4 flex flex-col gap-4">
          {homework.map((hw) => (
            <HomeworkCard key={hw.id} hw={hw} />
          ))}
        </TabsContent>

        {groups.map((g) => (
          <TabsContent key={g.id} value={g.id} className="mt-4 flex flex-col gap-4">
            {homework.filter((hw) => hw.groupId === g.id).map((hw) => (
              <HomeworkCard key={hw.id} hw={hw} />
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function HomeworkCard({ hw }: { hw: HomeworkAssignment }) {
  const group = groups.find((g) => g.id === hw.groupId)
  const submissions = homeworkSubmissions.filter((s) => s.assignmentId === hw.id)
  const groupStudentIds = group?.studentIds || []
  const totalStudents = groupStudentIds.length
  const submittedCount = submissions.length
  const gradedCount = submissions.filter((s) => s.grade !== undefined).length
  const isPastDue = new Date(hw.dueDate) < new Date()

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold text-foreground">{hw.title}</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">{group?.name} ({group?.level}) &middot; Muddat: {hw.dueDate}</p>
          </div>
          {isPastDue ? (
            <Badge variant="secondary" className="shrink-0">Tugagan</Badge>
          ) : (
            <Badge className="shrink-0 bg-primary/10 text-primary border-0">Faol</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{hw.description}</p>

        {/* Stats */}
        <div className="flex gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <FileText className="h-3.5 w-3.5" />
            <span>{submittedCount}/{totalStudents} topshirildi</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            <span>{gradedCount} baholandi</span>
          </div>
        </div>

        {/* Submissions */}
        {submissions.length > 0 && (
          <div className="flex flex-col gap-2">
            {submissions.map((sub) => {
              const student = users.find((u) => u.id === sub.studentId)
              return (
                <div key={sub.id} className="flex items-center gap-3 rounded-lg bg-muted/50 p-3">
                  <Avatar className="h-7 w-7 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                      {student?.fullName.split(" ").map(n => n[0]).join("") || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{student?.fullName}</p>
                    <p className="text-xs text-muted-foreground truncate">{sub.content}</p>
                  </div>
                  {sub.grade !== undefined ? (
                    <Badge className="bg-primary/10 text-primary border-0">{sub.grade}</Badge>
                  ) : (
                    <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" /> Tekshirilmagan</Badge>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Unsubmitted students */}
        {totalStudents > submittedCount && (
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <XCircle className="h-3.5 w-3.5 text-destructive" />
            <span>{totalStudents - submittedCount} o'quvchi topshirmagan</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
