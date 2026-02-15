"use client"

import { useState } from "react"
import { groups, getStudentsByGroup } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { Save } from "lucide-react"

export default function TeacherGradesPage() {
  const [selectedGroup, setSelectedGroup] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [topic, setTopic] = useState("")
  const [gradeValues, setGradeValues] = useState<Record<string, string>>({})

  const students = selectedGroup ? getStudentsByGroup(selectedGroup) : []

  const handleGroupChange = (groupId: string) => {
    setSelectedGroup(groupId)
    const newGrades: Record<string, string> = {}
    getStudentsByGroup(groupId).forEach((s) => { newGrades[s.id] = "" })
    setGradeValues(newGrades)
  }

  const handleSave = () => {
    if (!topic) {
      toast.error("Mavzuni kiriting")
      return
    }
    toast.success("Baholar saqlandi!")
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Baholar" description="O'quvchilarga baho qo'ying" />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={selectedGroup} onValueChange={handleGroupChange}>
          <SelectTrigger className="h-11 rounded-xl sm:w-48"><SelectValue placeholder="Guruhni tanlang" /></SelectTrigger>
          <SelectContent>
            {groups.map((g) => (
              <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="h-11 rounded-xl sm:w-48" />
        <Input placeholder="Dars mavzusi" value={topic} onChange={(e) => setTopic(e.target.value)} className="h-11 rounded-xl flex-1" />
      </div>

      {students.length > 0 && (
        <>
          <div className="flex flex-col gap-3">
            {students.map((student) => (
              <Card key={student.id}>
                <CardContent className="flex items-center gap-4 p-4">
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {student.fullName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <p className="font-medium text-foreground text-sm flex-1">{student.fullName}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      placeholder="0-100"
                      value={gradeValues[student.id] || ""}
                      onChange={(e) => setGradeValues((prev) => ({ ...prev, [student.id]: e.target.value }))}
                      className="h-9 w-20 rounded-lg text-center"
                    />
                    <span className="text-sm text-muted-foreground">/ 100</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Button className="rounded-xl gap-2" onClick={handleSave}>
            <Save className="h-4 w-4" /> Saqlash
          </Button>
        </>
      )}
    </div>
  )
}
