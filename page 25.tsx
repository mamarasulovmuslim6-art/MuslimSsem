"use client"

import { useAuth } from "@/lib/auth-context"
import { getStudentPayments } from "@/lib/mock-data"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, AlertCircle } from "lucide-react"

const statusConfig = {
  paid: { label: "To'langan", variant: "default" as const, color: "bg-primary/10 text-primary" },
  pending: { label: "Kutilmoqda", variant: "secondary" as const, color: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400" },
  unpaid: { label: "To'lanmagan", variant: "destructive" as const, color: "bg-destructive/10 text-destructive" },
}

export default function StudentPaymentsPage() {
  const { user } = useAuth()
  if (!user) return null

  const payments = getStudentPayments(user.id)
  const unpaid = payments.filter((p) => p.status !== "paid")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="To'lovlar" description="Oylik to'lov holati" />

      {unpaid.length > 0 && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertCircle className="h-5 w-5 text-destructive shrink-0" />
            <div>
              <p className="font-medium text-foreground">{"To'lanmagan to'lovlar mavjud"}</p>
              <p className="text-sm text-muted-foreground">{unpaid.length} ta oy uchun {"to'lov"} qilish kerak</p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="h-6 w-6" />
            <span className="font-semibold">{"To'lov ma'lumotlari"}</span>
          </div>
          <p className="text-sm opacity-80">Karta raqami</p>
          <p className="text-lg font-mono font-bold mt-1">8600 **** **** 1234</p>
          <p className="text-sm opacity-80 mt-3">Oylik summa: 500,000 {"so'm"}</p>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        {payments.map((payment) => {
          const config = statusConfig[payment.status]
          return (
            <Card key={payment.id} className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-foreground">{payment.month} {payment.year}</p>
                  <p className="text-sm text-muted-foreground">
                    {payment.amount.toLocaleString()} {"so'm"}
                  </p>
                  {payment.paidDate && (
                    <p className="text-xs text-muted-foreground mt-0.5">{"To'langan: "}{payment.paidDate}</p>
                  )}
                </div>
                <Badge variant={config.variant}>{config.label}</Badge>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
