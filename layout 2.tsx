"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { cn } from "@/lib/utils"
import {
  Home,
  Users,
  GraduationCap,
  Megaphone,
  User,
  LogOut,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  CreditCard,
  Trophy,
  Calendar,
  FileText,
  Download,
  Settings,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

const sidebarSections = [
  {
    label: "Asosiy",
    items: [
      { href: "/teacher", icon: Home, label: "Bosh sahifa" },
      { href: "/teacher/groups", icon: Users, label: "Guruhlar" },
      { href: "/teacher/students", icon: GraduationCap, label: "O'quvchilar" },
    ],
  },
  {
    label: "Boshqaruv",
    items: [
      { href: "/teacher/attendance", icon: CalendarCheck, label: "Davomat" },
      { href: "/teacher/grades", icon: ClipboardList, label: "Baholar" },
      { href: "/teacher/payments", icon: CreditCard, label: "To'lovlar" },
      { href: "/teacher/homework", icon: FileText, label: "Uy vazifasi" },
    ],
  },
  {
    label: "Boshqa",
    items: [
      { href: "/teacher/rankings", icon: Trophy, label: "Reyting" },
      { href: "/teacher/announcements", icon: Megaphone, label: "E'lonlar" },
      { href: "/teacher/schedule", icon: Calendar, label: "Dars jadvali" },
      { href: "/teacher/export", icon: Download, label: "Eksport" },
      { href: "/teacher/settings", icon: Settings, label: "Sozlamalar" },
    ],
  },
]

const mobileNavItems = [
  { href: "/teacher", icon: Home, label: "Bosh sahifa" },
  { href: "/teacher/groups", icon: Users, label: "Guruhlar" },
  { href: "/teacher/students", icon: GraduationCap, label: "O'quvchilar" },
  { href: "/teacher/announcements", icon: Megaphone, label: "E'lonlar" },
  { href: "/teacher/profile", icon: User, label: "Profil" },
]

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex min-h-svh flex-col bg-background">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-border px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <span className="font-bold text-foreground text-sm">MUSLIM SSEM</span>
            <p className="text-xs text-muted-foreground">{"O'qituvchi paneli"}</p>
          </div>
        </div>
        <ScrollArea className="flex-1">
          <nav className="flex flex-col gap-6 p-4">
            {sidebarSections.map((section) => (
              <div key={section.label}>
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {section.label}
                </p>
                <div className="flex flex-col gap-1">
                  {section.items.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/teacher" && pathname.startsWith(item.href + "/"))
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>
        </ScrollArea>
        <div className="border-t border-border p-4">
          <Link
            href="/teacher/profile"
            className={cn(
              "mb-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              pathname === "/teacher/profile" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <User className="h-5 w-5" />
            Profil
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" onClick={() => { logout(); router.push("/") }} className="text-muted-foreground flex-1 justify-start gap-2">
              <LogOut className="h-4 w-4" /> Chiqish
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-card/80 px-4 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <BookOpen className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm text-foreground">MUSLIM SSEM</span>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => { logout(); router.push("/") }} className="h-9 w-9 text-muted-foreground">
            <LogOut className="h-4 w-4" />
            <span className="sr-only">Chiqish</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 animate-fade-in">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 flex h-16 items-center justify-around border-t border-border bg-card/95 backdrop-blur-md safe-area-bottom lg:hidden">
        {mobileNavItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 text-xs transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive && "drop-shadow-sm")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Bottom nav spacer */}
      <div className="h-16 lg:hidden" />
    </div>
  )
}
