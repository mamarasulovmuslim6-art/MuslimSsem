export type UserRole = "teacher" | "student"

export interface User {
  id: string
  fullName: string
  email: string
  phone: string
  role: UserRole
  avatar?: string
  groupId?: string
  bio?: string
  createdAt: string
}

export interface Group {
  id: string
  name: string
  level: string
  schedule: string
  studentIds: string[]
  createdAt: string
}

export interface AttendanceRecord {
  id: string
  studentId: string
  groupId: string
  date: string
  status: "present" | "excused" | "unexcused"
}

export interface Grade {
  id: string
  studentId: string
  groupId: string
  date: string
  topic: string
  score: number
  maxScore: number
}

export interface Payment {
  id: string
  studentId: string
  month: string
  year: number
  amount: number
  status: "paid" | "unpaid" | "pending"
  paidDate?: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  videoUrl?: string
  createdAt: string
  authorId: string
}

export interface ScheduleItem {
  id: string
  groupId: string
  dayOfWeek: number
  startTime: string
  endTime: string
  topic?: string
}

export interface HomeworkAssignment {
  id: string
  groupId: string
  title: string
  description: string
  dueDate: string
  createdAt: string
}

export interface HomeworkSubmission {
  id: string
  assignmentId: string
  studentId: string
  content: string
  submittedAt: string
  grade?: number
  feedback?: string
}

export interface StudentPerformance {
  studentId: string
  fullName: string
  groupName: string
  averageGrade: number
  attendancePercent: number
  homeworkPercent: number
  overallScore: number
}
