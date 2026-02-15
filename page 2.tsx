"use client"

import { useAuth } from "@/lib/auth-context"
import { users, groups, payments, calculateStudentPerformance, attendance } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Users,
  GraduationCap,
  TrendingUp,
  CreditCard,
  Plus,
  CalendarCheck,
  Megaphone,
} from "lucide-react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"

export default function TeacherDashboard() {
  const { user } = useAuth()
  if (!user) return null

  const students = users.filter((u) => u.role === "student")
  const totalStudents = students.length
  const totalGroups = groups.length

  const avgPerformance = Math.round(
    students.reduce((s, st) => s + calculateStudentPerformance(st.id), 0) / totalStudents
  )

  const paidPayments = payments.filter((p) => p.status === "paid").length
  const totalPayments = payments.length
  const paymentPercent = Math.round((paidPayments / totalPayments) * 100)

  // Performance chart data per group
  const performanceData = groups.map((g) => {
    const groupStudents = students.filter((s) => s.groupId === g.id)
    const avg = groupStudents.length > 0
      ? Math.round(groupStudents.reduce((s, st) => s + calculateStudentPerformance(st.id), 0) / groupStudents.length)
      : 0
    return { name: g.name, natija: avg }
  })

  // Payment pie chart
  const paymentPie = [
    { name: "To'langan", value: payments.filter((p) => p.status === "paid").length, color: "hsl(172, 66%, 35%)" },
    { name: "Kutilmoqda", value: payments.filter((p) => p.status === "pending").length, color: "hsl(38, 92%, 50%)" },
    { name: "To'lanmagan", value: payments.filter((p) => p.status === "unpaid").length, color: "hsl(0, 84%, 60%)" },
  ]

  // Attendance trend (last 10 days)
  const attendanceTrend = Array.from({ length: 10 }, (_, i) => {
    const day = i + 1
    const date = `2025-01-${String(day).padStart(2, "0")}`
    const dayRecords = attendance.filter((a) => a.date === date)
    const present = dayRecords.filter((a) => a.status === "present").length
    const percent = dayRecords.length > 0 ? Math.round((present / dayRecords.length) * 100) : 0
    return { kun: `${day}-yan`, davomat: percent }
  })

  const stats = [
    { label: "O'quvchilar", value: totalStudents, icon: Users, href: "/teacher/students", color: "bg-primary/10 text-primary" },
    { label: "Guruhlar", value: totalGroups, icon: GraduationCap, href: "/teacher/groups", color: "bg-accent/10 text-accent" },
    { label: "O'rtacha natija", value: `${avgPerformance}%`, icon: TrendingUp, href: "/teacher/rankings", color: "bg-primary/10 text-primary" },
    { label: "To'lovlar", value: `${paymentPercent}%`, icon: CreditCard, href: "/teacher/payments", color: "bg-accent/10 text-accent" },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Assalomu alaykum, {user.fullName}!</h1>
        <p className="text-muted-foreground mt-1">{"O'quv jarayonini boshqaring"}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="h-full transition-all hover:shadow-md">
              <CardContent className="flex flex-col gap-3 p-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-2">
        <Button asChild size="sm" className="rounded-xl gap-2">
          <Link href="/teacher/groups"><Plus className="h-4 w-4" /> Yangi guruh</Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="rounded-xl gap-2">
          <Link href="/teacher/attendance"><CalendarCheck className="h-4 w-4" /> Davomat</Link>
        </Button>
        <Button asChild size="sm" variant="outline" className="rounded-xl gap-2">
          <Link href="/teacher/announcements"><Megaphone className="h-4 w-4" /> {"E'lon"}</Link>
        </Button>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Performance Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">Guruhlar bo'yicha natija</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                    labelStyle={{ color: "hsl(var(--foreground))" }}
                  />
                  <Bar dataKey="natija" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Payment Pie */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">{"To'lov holati"}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentPie}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {paymentPie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
              {paymentPie.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name} ({item.value})
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Trend */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold text-foreground">Davomat tendensiyasi (yanvar)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="kun" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                />
                <Line type="monotone" dataKey="davomat" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
