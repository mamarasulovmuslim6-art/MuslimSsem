"use client"

import { useState } from "react"
import { users, groups, payments } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { toast } from "sonner"
import { CheckCircle2, CreditCard, AlertCircle } from "lucide-react"

export default function TeacherPaymentsPage() {
  const [groupFilter, setGroupFilter] = useState("all")
  const [monthFilter, setMonthFilter] = useState("all")
  const students = users.filter((u) => u.role === "student")
  const months = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun"]

  const paidTotal = payments.filter((p) => p.status === "paid").length
  const pendingTotal = payments.filter((p) => p.status === "pending").length
  const unpaidTotal = payments.filter((p) => p.status === "unpaid").length

  const filteredStudents = students.filter((s) => groupFilter === "all" || s.groupId === groupFilter)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="To'lovlar" description="O'quvchilar to'lov holatini boshqaring" />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex flex-col items-center p-4">
            <CheckCircle2 className="h-5 w-5 text-primary mb-1" />
            <span className="text-xl font-bold text-primary">{paidTotal}</span>
            <span className="text-xs text-muted-foreground">{"To'langan"}</span>
          </CardContent>
        </Card>
        <Card className="border-yellow-500/20 bg-yellow-500/5">
          <CardContent className="flex flex-col items-center p-4">
            <CreditCard className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mb-1" />
            <span className="text-xl font-bold text-yellow-600 dark:text-yellow-400">{pendingTotal}</span>
            <span className="text-xs text-muted-foreground">Kutilmoqda</span>
          </CardContent>
        </Card>
        <Card className="border-destructive/20 bg-destructive/5">
          <CardContent className="flex flex-col items-center p-4">
            <AlertCircle className="h-5 w-5 text-destructive mb-1" />
            <span className="text-xl font-bold text-destructive">{unpaidTotal}</span>
            <span className="text-xs text-muted-foreground">{"To'lanmagan"}</span>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Select value={groupFilter} onValueChange={setGroupFilter}>
          <SelectTrigger className="h-11 rounded-xl sm:w-48"><SelectValue placeholder="Guruh" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha guruhlar</SelectItem>
            {groups.map((g) => <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={monthFilter} onValueChange={setMonthFilter}>
          <SelectTrigger className="h-11 rounded-xl sm:w-48"><SelectValue placeholder="Oy" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha oylar</SelectItem>
            {months.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Student Payment List */}
      <div className="flex flex-col gap-3">
        {filteredStudents.map((student) => {
          const studentPayments = payments.filter((p) => {
            const matchStudent = p.studentId === student.id
            const matchMonth = monthFilter === "all" || p.month === monthFilter
            return matchStudent && matchMonth
          })
          const group = groups.find((g) => g.id === student.groupId)

          return (
            <Card key={student.id}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-9 w-9 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                      {student.fullName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground text-sm truncate">{student.fullName}</p>
                    {group && <p className="text-xs text-muted-foreground">{group.name}</p>}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {studentPayments.map((p) => (
                    <div key={p.id} className="flex items-center gap-2">
                      <Badge
                        variant={p.status === "paid" ? "default" : p.status === "pending" ? "secondary" : "destructive"}
                        className="text-xs"
                      >
                        {p.month}: {p.status === "paid" ? "To'langan" : p.status === "pending" ? "Kutilmoqda" : "To'lanmagan"}
                      </Badge>
                      {p.status !== "paid" && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-6 px-2 text-xs text-primary"
                          onClick={() => toast.success(`${student.fullName} - ${p.month} to'lovi tasdiqlandi`)}
                        >
                          Tasdiqlash
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
