"use client"

import { useState } from "react"
import { users, groups, calculateStudentPerformance } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Search, ChevronRight } from "lucide-react"

export default function TeacherStudentsPage() {
  const [search, setSearch] = useState("")
  const [groupFilter, setGroupFilter] = useState("all")

  const students = users.filter((u) => u.role === "student")
  const filtered = students.filter((s) => {
    const matchSearch = s.fullName.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase())
    const matchGroup = groupFilter === "all" || s.groupId === groupFilter
    return matchSearch && matchGroup
  })

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="O'quvchilar" description={`Jami: ${students.length} ta o'quvchi`} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Ism yoki email bo'yicha qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-11 rounded-xl"
          />
        </div>
        <Select value={groupFilter} onValueChange={setGroupFilter}>
          <SelectTrigger className="h-11 w-full sm:w-48 rounded-xl">
            <SelectValue placeholder="Guruh" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Barcha guruhlar</SelectItem>
            {groups.map((g) => (
              <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((student) => {
          const group = groups.find((g) => g.id === student.groupId)
          const performance = calculateStudentPerformance(student.id)

          return (
            <Link key={student.id} href={`/teacher/students/${student.id}`}>
              <Card className="transition-all hover:shadow-md hover:border-primary/30">
                <CardContent className="flex items-center gap-4 p-4">
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {student.fullName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{student.fullName}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {group && <Badge variant="secondary" className="text-xs">{group.name}</Badge>}
                      <span className="text-xs text-muted-foreground">{student.phone}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge variant={performance >= 80 ? "default" : performance >= 60 ? "secondary" : "destructive"}>
                      {performance}%
                    </Badge>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
        {filtered.length === 0 && (
          <Card><CardContent className="p-8 text-center text-muted-foreground">{"O'quvchi topilmadi."}</CardContent></Card>
        )}
      </div>
    </div>
  )
}
