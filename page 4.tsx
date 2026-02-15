"use client"

import { useState } from "react"
import { groups, getStudentsByGroup } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "sonner"
import { Save } from "lucide-react"

type AttendanceStatus = "present" | "excused" | "unexcused"

export default function TeacherAttendancePage() {
  const [selectedGroup, setSelectedGroup] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])
  const [records, setRecords] = useState<Record<string, AttendanceStatus>>({})

  const students = selectedGroup ? getStudentsByGroup(selectedGroup) : []

  const handleGroupChange = (groupId: string) => {
    setSelectedGroup(groupId)
    const newRecords: Record<string, AttendanceStatus> = {}
    getStudentsByGroup(groupId).forEach((s) => { newRecords[s.id] = "present" })
    setRecords(newRecords)
  }

  const handleSave = () => {
    toast.success("Davomat saqlandi!")
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Davomat" description="Darsga qatnashishni belgilang" />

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
      </div>

      {students.length > 0 && (
        <>
          <div className="flex flex-col gap-3">
            {students.map((student) => (
              <Card key={student.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                        {student.fullName.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <p className="font-medium text-foreground text-sm">{student.fullName}</p>
                  </div>
                  <RadioGroup
                    value={records[student.id] || "present"}
                    onValueChange={(v) => setRecords((prev) => ({ ...prev, [student.id]: v as AttendanceStatus }))}
                    className="flex gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="present" id={`${student.id}-p`} />
                      <Label htmlFor={`${student.id}-p`} className="text-sm text-foreground cursor-pointer">Keldi</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="excused" id={`${student.id}-e`} />
                      <Label htmlFor={`${student.id}-e`} className="text-sm text-foreground cursor-pointer">Sababli</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="unexcused" id={`${student.id}-u`} />
                      <Label htmlFor={`${student.id}-u`} className="text-sm text-foreground cursor-pointer">Sababsiz</Label>
                    </div>
                  </RadioGroup>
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
