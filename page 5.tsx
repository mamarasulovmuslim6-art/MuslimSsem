"use client"

import { useState } from "react"
import { users, groups, grades, attendance, payments, getTopStudents } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Download, FileSpreadsheet, FileText, Users, ClipboardList, CreditCard, Trophy } from "lucide-react"
import { toast } from "sonner"

type ExportType = "students" | "grades" | "attendance" | "payments" | "rankings"

const exportTypes: { value: ExportType; label: string; icon: React.ElementType; description: string }[] = [
  { value: "students", label: "O'quvchilar ro'yxati", icon: Users, description: "Barcha o'quvchilar ma'lumotlari" },
  { value: "grades", label: "Baholar", icon: ClipboardList, description: "Barcha baholar jadvali" },
  { value: "attendance", label: "Davomat", icon: FileText, description: "Davomat qaydlari" },
  { value: "payments", label: "To'lovlar", icon: CreditCard, description: "To'lov holati" },
  { value: "rankings", label: "Reyting", icon: Trophy, description: "O'quvchilar reytingi" },
]

function generateCSV(type: ExportType, groupId: string): string {
  const filterGroup = groupId !== "all"
  const group = groups.find((g) => g.id === groupId)

  switch (type) {
    case "students": {
      const students = users.filter((u) => u.role === "student" && (!filterGroup || u.groupId === groupId))
      const header = "Ism,Email,Telefon,Guruh,Ro'yxatdan o'tgan"
      const rows = students.map((s) => {
        const g = groups.find((gr) => gr.id === s.groupId)
        return `${s.fullName},${s.email},${s.phone},${g?.name || ""},${s.createdAt}`
      })
      return [header, ...rows].join("\n")
    }
    case "grades": {
      const filtered = filterGroup ? grades.filter((g) => g.groupId === groupId) : grades
      const header = "O'quvchi,Mavzu,Baho,Maksimal,Sana"
      const rows = filtered.map((g) => {
        const student = users.find((u) => u.id === g.studentId)
        return `${student?.fullName || ""},${g.topic},${g.score},${g.maxScore},${g.date}`
      })
      return [header, ...rows].join("\n")
    }
    case "attendance": {
      const filtered = filterGroup ? attendance.filter((a) => a.groupId === groupId) : attendance
      const header = "O'quvchi,Sana,Holat"
      const statusMap = { present: "Keldi", excused: "Sababli", unexcused: "Kelmadi" }
      const rows = filtered.map((a) => {
        const student = users.find((u) => u.id === a.studentId)
        return `${student?.fullName || ""},${a.date},${statusMap[a.status]}`
      })
      return [header, ...rows].join("\n")
    }
    case "payments": {
      const students = users.filter((u) => u.role === "student" && (!filterGroup || u.groupId === groupId))
      const studentIds = new Set(students.map((s) => s.id))
      const filtered = payments.filter((p) => studentIds.has(p.studentId))
      const header = "O'quvchi,Oy,Yil,Summa,Holat,To'langan sana"
      const statusMap = { paid: "To'langan", pending: "Kutilmoqda", unpaid: "To'lanmagan" }
      const rows = filtered.map((p) => {
        const student = users.find((u) => u.id === p.studentId)
        return `${student?.fullName || ""},${p.month},${p.year},${p.amount},${statusMap[p.status]},${p.paidDate || ""}`
      })
      return [header, ...rows].join("\n")
    }
    case "rankings": {
      const top = getTopStudents(12)
      const filtered = filterGroup ? top.filter((s) => s.groupName === group?.name) : top
      const header = "O'rin,Ism,Guruh,Ball"
      const rows = filtered.map((s, i) => `${i + 1},${s.fullName},${s.groupName},${s.score}%`)
      return [header, ...rows].join("\n")
    }
    default:
      return ""
  }
}

export default function TeacherExportPage() {
  const [exportType, setExportType] = useState<ExportType>("students")
  const [groupId, setGroupId] = useState("all")

  const handleExport = () => {
    const csv = generateCSV(exportType, groupId)
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `muslim-ssem-${exportType}-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    toast.success("Fayl muvaffaqiyatli yuklandi!")
  }

  const selectedType = exportTypes.find((t) => t.value === exportType)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Eksport" description="Ma'lumotlarni CSV formatida yuklab oling" />

      {/* Export Type Selection */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {exportTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => setExportType(type.value)}
            className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all ${
              exportType === type.value
                ? "border-primary bg-primary/5 text-primary ring-1 ring-primary/20"
                : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:bg-muted/50"
            }`}
          >
            <type.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{type.label}</span>
          </button>
        ))}
      </div>

      {/* Export Config */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <FileSpreadsheet className="h-4 w-4 text-primary" />
            Eksport sozlamalari
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label>{"Ma'lumot turi"}</Label>
            <div className="flex items-center gap-2">
              {selectedType && <selectedType.icon className="h-4 w-4 text-primary" />}
              <span className="text-sm font-medium text-foreground">{selectedType?.label}</span>
              <Badge variant="secondary" className="ml-auto">{selectedType?.description}</Badge>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Guruh</Label>
            <Select value={groupId} onValueChange={setGroupId}>
              <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Barcha guruhlar</SelectItem>
                {groups.map((g) => (
                  <SelectItem key={g.id} value={g.id}>{g.name} ({g.level})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleExport} className="gap-2 rounded-xl w-full sm:w-auto self-start">
            <Download className="h-4 w-4" /> CSV yuklash
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
