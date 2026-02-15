import type {
  User,
  Group,
  AttendanceRecord,
  Grade,
  Payment,
  Announcement,
  ScheduleItem,
  HomeworkAssignment,
  HomeworkSubmission,
} from "./types"

// ============ ADMIN CREDENTIALS ============
export const ADMIN_CREDENTIALS = {
  email: "mamarasulovmuslim6@gmail.com",
  password: "MUSLIM2001#",
}

// ============ USERS ============
export const users: User[] = [
  {
    id: "admin-1",
    fullName: "Muslim Mamarasulov",
    email: "mamarasulovmuslim6@gmail.com",
    phone: "+998900000001",
    role: "teacher",
    avatar: "",
    bio: "Platformaning asosiy administratori. To'liq boshqaruv huquqiga ega.",
    createdAt: "2024-01-01",
  },
  {
    id: "teacher-1",
    fullName: "Abdullayev Kamol",
    email: "teacher@test.com",
    phone: "+998901234567",
    role: "teacher",
    avatar: "",
    bio: "Koreya tili bo'yicha 5 yillik tajribaga ega o'qituvchi. TOPIK 6 darajasi.",
    createdAt: "2024-01-01",
  },
  {
    id: "student-1",
    fullName: "Karimova Nilufar",
    email: "student@test.com",
    phone: "+998901111111",
    role: "student",
    groupId: "group-1",
    createdAt: "2024-02-01",
  },
  {
    id: "student-2",
    fullName: "Toshmatov Jasur",
    email: "jasur@test.com",
    phone: "+998902222222",
    role: "student",
    groupId: "group-1",
    createdAt: "2024-02-05",
  },
  {
    id: "student-3",
    fullName: "Rahimova Madina",
    email: "madina@test.com",
    phone: "+998903333333",
    role: "student",
    groupId: "group-1",
    createdAt: "2024-02-10",
  },
  {
    id: "student-4",
    fullName: "Azimov Sardor",
    email: "sardor@test.com",
    phone: "+998904444444",
    role: "student",
    groupId: "group-2",
    createdAt: "2024-03-01",
  },
  {
    id: "student-5",
    fullName: "Yusupova Dildora",
    email: "dildora@test.com",
    phone: "+998905555555",
    role: "student",
    groupId: "group-2",
    createdAt: "2024-03-05",
  },
  {
    id: "student-6",
    fullName: "Nurmatov Bobur",
    email: "bobur@test.com",
    phone: "+998906666666",
    role: "student",
    groupId: "group-2",
    createdAt: "2024-03-10",
  },
  {
    id: "student-7",
    fullName: "Saidova Zulfiya",
    email: "zulfiya@test.com",
    phone: "+998907777777",
    role: "student",
    groupId: "group-3",
    createdAt: "2024-04-01",
  },
  {
    id: "student-8",
    fullName: "Mirzayev Otabek",
    email: "otabek@test.com",
    phone: "+998908888888",
    role: "student",
    groupId: "group-3",
    createdAt: "2024-04-05",
  },
  {
    id: "student-9",
    fullName: "Hasanova Gulnora",
    email: "gulnora@test.com",
    phone: "+998909999999",
    role: "student",
    groupId: "group-3",
    createdAt: "2024-04-10",
  },
  {
    id: "student-10",
    fullName: "Raxmatullayev Behruz",
    email: "behruz@test.com",
    phone: "+998901010101",
    role: "student",
    groupId: "group-1",
    createdAt: "2024-05-01",
  },
  {
    id: "student-11",
    fullName: "Ergasheva Shahlo",
    email: "shahlo@test.com",
    phone: "+998901110011",
    role: "student",
    groupId: "group-2",
    createdAt: "2024-05-05",
  },
  {
    id: "student-12",
    fullName: "Qodirov Sherzod",
    email: "sherzod@test.com",
    phone: "+998901212121",
    role: "student",
    groupId: "group-3",
    createdAt: "2024-05-10",
  },
]

// ============ GROUPS ============
export const groups: Group[] = [
  {
    id: "group-1",
    name: "Boshlang'ich",
    level: "TOPIK I",
    schedule: "Dush, Chor, Jum - 10:00",
    studentIds: ["student-1", "student-2", "student-3", "student-10"],
    createdAt: "2024-01-15",
  },
  {
    id: "group-2",
    name: "O'rta",
    level: "TOPIK II",
    schedule: "Sesh, Pay - 14:00",
    studentIds: ["student-4", "student-5", "student-6", "student-11"],
    createdAt: "2024-02-01",
  },
  {
    id: "group-3",
    name: "Yuqori",
    level: "TOPIK III-IV",
    schedule: "Dush, Chor - 18:00",
    studentIds: ["student-7", "student-8", "student-9", "student-12"],
    createdAt: "2024-03-01",
  },
]

// ============ ATTENDANCE ============
function generateAttendance(): AttendanceRecord[] {
  const records: AttendanceRecord[] = []
  const statuses: AttendanceRecord["status"][] = ["present", "excused", "unexcused"]
  let id = 1
  const students = users.filter((u) => u.role === "student")

  for (const student of students) {
    for (let day = 1; day <= 20; day++) {
      const date = `2025-01-${String(day).padStart(2, "0")}`
      const rand = Math.random()
      const status = rand < 0.75 ? "present" : rand < 0.9 ? "excused" : "unexcused"
      records.push({
        id: `att-${id++}`,
        studentId: student.id,
        groupId: student.groupId || "",
        date,
        status: statuses.includes(status) ? status : "present",
      })
    }
  }
  return records
}

export const attendance: AttendanceRecord[] = generateAttendance()

// ============ GRADES ============
function generateGrades(): Grade[] {
  const records: Grade[] = []
  const topics = [
    "Hangul alifbosi",
    "Salomlashish",
    "O'zini tanishtirish",
    "Raqamlar",
    "Oila a'zolari",
    "Kundalik hayot",
    "Ovqatlanish",
    "Sayohat",
    "Do'konda xarid",
    "Kasallik va salomatlik",
  ]
  let id = 1
  const students = users.filter((u) => u.role === "student")

  for (const student of students) {
    for (let i = 0; i < topics.length; i++) {
      const date = `2025-01-${String(i + 1).padStart(2, "0")}`
      records.push({
        id: `grade-${id++}`,
        studentId: student.id,
        groupId: student.groupId || "",
        date,
        topic: topics[i],
        score: Math.floor(Math.random() * 30) + 70,
        maxScore: 100,
      })
    }
  }
  return records
}

export const grades: Grade[] = generateGrades()

// ============ PAYMENTS ============
function generatePayments(): Payment[] {
  const records: Payment[] = []
  const months = [
    "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun",
    "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"
  ]
  let id = 1
  const students = users.filter((u) => u.role === "student")

  for (const student of students) {
    for (let m = 0; m < 6; m++) {
      const rand = Math.random()
      const status = rand < 0.7 ? "paid" : rand < 0.85 ? "pending" : "unpaid"
      records.push({
        id: `pay-${id++}`,
        studentId: student.id,
        month: months[m],
        year: 2025,
        amount: 500000,
        status: status as Payment["status"],
        paidDate: status === "paid" ? `2025-${String(m + 1).padStart(2, "0")}-05` : undefined,
      })
    }
  }
  return records
}

export const payments: Payment[] = generatePayments()

// ============ ANNOUNCEMENTS ============
export const announcements: Announcement[] = [
  {
    id: "ann-1",
    title: "Yangi o'quv yili boshlanmoqda!",
    content:
      "Assalomu alaykum, hurmatli o'quvchilar! Yangi o'quv yili 15-yanvardan boshlanadi. Barchangizni kutib qolamiz.",
    createdAt: "2025-01-10",
    authorId: "teacher-1",
  },
  {
    id: "ann-2",
    title: "TOPIK imtihoniga tayyorgarlik",
    content:
      "TOPIK imtihoni aprel oyida bo'lib o'tadi. Hamma o'quvchilarga tayyorgarlik ko'rishni maslahat beraman. Qo'shimcha darslar tashkil qilinadi.",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    createdAt: "2025-01-12",
    authorId: "teacher-1",
  },
  {
    id: "ann-3",
    title: "Dam olish kuni e'lon qilinadi",
    content: "16-yanvar kuni bayram munosabati bilan darslar bo'lmaydi. Barchangizga yoqimli dam olish tilaymiz!",
    createdAt: "2025-01-14",
    authorId: "teacher-1",
  },
  {
    id: "ann-4",
    title: "Uy vazifalarini o'z vaqtida topshiring",
    content:
      "Hurmatli o'quvchilar, uy vazifalarini belgilangan muddatda topshirishingizni so'rayman. Kechiktirilgan vazifalar uchun ball kamaytiriladi.",
    createdAt: "2025-01-18",
    authorId: "teacher-1",
  },
  {
    id: "ann-5",
    title: "Koreya madaniyati haftaligi",
    content:
      "Kelasi haftada Koreya madaniyati haftaligi o'tkaziladi. Koreya oshxonasi, film ko'rish va K-pop musiqasi bo'ladi!",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    createdAt: "2025-01-20",
    authorId: "teacher-1",
  },
]

// ============ SCHEDULE ============
export const schedule: ScheduleItem[] = [
  { id: "sch-1", groupId: "group-1", dayOfWeek: 1, startTime: "10:00", endTime: "11:30", topic: "Grammatika" },
  { id: "sch-2", groupId: "group-1", dayOfWeek: 3, startTime: "10:00", endTime: "11:30", topic: "So'zlashish" },
  { id: "sch-3", groupId: "group-1", dayOfWeek: 5, startTime: "10:00", endTime: "11:30", topic: "Tinglash" },
  { id: "sch-4", groupId: "group-2", dayOfWeek: 2, startTime: "14:00", endTime: "15:30", topic: "Grammatika" },
  { id: "sch-5", groupId: "group-2", dayOfWeek: 4, startTime: "14:00", endTime: "15:30", topic: "Yozish" },
  { id: "sch-6", groupId: "group-3", dayOfWeek: 1, startTime: "18:00", endTime: "19:30", topic: "TOPIK tayyorgarlik" },
  { id: "sch-7", groupId: "group-3", dayOfWeek: 3, startTime: "18:00", endTime: "19:30", topic: "So'zlashish amaliyot" },
]

// ============ HOMEWORK ============
export const homeworkAssignments: HomeworkAssignment[] = [
  {
    id: "hw-1",
    groupId: "group-1",
    title: "Hangul yozish mashqi",
    description: "Hangul alifbosidagi barcha harflarni 10 martadan yozing.",
    dueDate: "2025-01-20",
    createdAt: "2025-01-15",
  },
  {
    id: "hw-2",
    groupId: "group-1",
    title: "O'zingizni tanishtiring",
    description: "Koreya tilida o'zingiz haqingizda 5 ta gap yozing.",
    dueDate: "2025-01-25",
    createdAt: "2025-01-18",
  },
  {
    id: "hw-3",
    groupId: "group-2",
    title: "Grammatika mashqlari",
    description: "Darslikdagi 45-50 sahifadagi mashqlarni bajaring.",
    dueDate: "2025-01-22",
    createdAt: "2025-01-16",
  },
  {
    id: "hw-4",
    groupId: "group-3",
    title: "TOPIK Reading test",
    description: "TOPIK II 52-chi imtihon reading qismini ishlang.",
    dueDate: "2025-01-28",
    createdAt: "2025-01-20",
  },
]

export const homeworkSubmissions: HomeworkSubmission[] = [
  {
    id: "sub-1",
    assignmentId: "hw-1",
    studentId: "student-1",
    content: "Barcha harflar yozildi. Rasm ilova qilingan.",
    submittedAt: "2025-01-19",
    grade: 90,
    feedback: "Juda yaxshi! Davom eting.",
  },
  {
    id: "sub-2",
    assignmentId: "hw-1",
    studentId: "student-2",
    content: "Vazifa bajarildi.",
    submittedAt: "2025-01-20",
    grade: 85,
    feedback: "Yaxshi, lekin ba'zi harflarni qayta yozing.",
  },
  {
    id: "sub-3",
    assignmentId: "hw-2",
    studentId: "student-1",
    content: "Mening ismim Nilufar. Men O'zbekistondan keldim...",
    submittedAt: "2025-01-24",
  },
  {
    id: "sub-4",
    assignmentId: "hw-3",
    studentId: "student-4",
    content: "Mashqlar bajarildi. 45-50 sahifalar.",
    submittedAt: "2025-01-21",
    grade: 95,
    feedback: "A'lo! Grammatika juda yaxshi o'zlashtirilgan.",
  },
]

// ============ HELPER FUNCTIONS ============
export function getStudentsByGroup(groupId: string): User[] {
  const group = groups.find((g) => g.id === groupId)
  if (!group) return []
  return users.filter((u) => group.studentIds.includes(u.id))
}

export function getStudentGrades(studentId: string): Grade[] {
  return grades.filter((g) => g.studentId === studentId)
}

export function getStudentAttendance(studentId: string): AttendanceRecord[] {
  return attendance.filter((a) => a.studentId === studentId)
}

export function getStudentPayments(studentId: string): Payment[] {
  return payments.filter((p) => p.studentId === studentId)
}

export function getGroupSchedule(groupId: string): ScheduleItem[] {
  return schedule.filter((s) => s.groupId === groupId)
}

export function getGroupHomework(groupId: string): HomeworkAssignment[] {
  return homeworkAssignments.filter((h) => h.groupId === groupId)
}

export function calculateStudentPerformance(studentId: string): number {
  const studentGrades = getStudentGrades(studentId)
  const studentAttendance = getStudentAttendance(studentId)

  if (studentGrades.length === 0 && studentAttendance.length === 0) return 0

  const avgGrade =
    studentGrades.length > 0
      ? studentGrades.reduce((sum, g) => sum + (g.score / g.maxScore) * 100, 0) / studentGrades.length
      : 0

  const attendancePercent =
    studentAttendance.length > 0
      ? (studentAttendance.filter((a) => a.status === "present").length / studentAttendance.length) * 100
      : 0

  const hwSubmitted = homeworkSubmissions.filter((s) => s.studentId === studentId).length
  const hwTotal = homeworkAssignments.filter((h) => {
    const student = users.find((u) => u.id === studentId)
    return student?.groupId === h.groupId
  }).length
  const hwPercent = hwTotal > 0 ? (hwSubmitted / hwTotal) * 100 : 0

  return Math.round(avgGrade * 0.4 + attendancePercent * 0.35 + hwPercent * 0.25)
}

export function getTopStudents(limit: number = 10): Array<{
  studentId: string
  fullName: string
  groupName: string
  score: number
}> {
  const students = users.filter((u) => u.role === "student")
  const ranked = students
    .map((s) => {
      const group = groups.find((g) => g.id === s.groupId)
      return {
        studentId: s.id,
        fullName: s.fullName,
        groupName: group?.name || "",
        score: calculateStudentPerformance(s.id),
      }
    })
    .sort((a, b) => b.score - a.score)

  return ranked.slice(0, limit)
}

export const dayNames = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"]
