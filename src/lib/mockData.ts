export type Course = {
  id: string
  code: string
  title: string
  units: number
  level: number
  type: 'compulsory' | 'elective'
  prerequisite: string | null
  department: string
  semester: number
  enrolled: number
  capacity: number
}

export type Student = {
  id: string
  name: string
  matric: string
  email: string
  phone: string
  level: number
  cgpa: number
  department: string
  faculty: string
  entryYear: string
  completedCourses: string[]
  avatar: string
}

export type Registration = {
  id: string
  studentId: string
  studentName: string
  studentMatric: string
  studentLevel: number
  session: string
  semester: number
  courses: string[]
  totalUnits: number
  status: 'pending' | 'approved' | 'rejected'
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string
  remarks?: string
}

export const COURSES: Course[] = [
  { id: 'c1', code: 'CS301', title: 'Data Structures & Algorithms', units: 3, level: 300, type: 'compulsory', prerequisite: null, department: 'Computer Science', semester: 2, enrolled: 87, capacity: 120 },
  { id: 'c2', code: 'CS302', title: 'Operating Systems', units: 3, level: 300, type: 'compulsory', prerequisite: 'CS201', department: 'Computer Science', semester: 2, enrolled: 82, capacity: 120 },
  { id: 'c3', code: 'CS303', title: 'Database Management Systems', units: 3, level: 300, type: 'compulsory', prerequisite: 'CS202', department: 'Computer Science', semester: 2, enrolled: 79, capacity: 120 },
  { id: 'c4', code: 'CS304', title: 'Software Engineering', units: 3, level: 300, type: 'compulsory', prerequisite: null, department: 'Computer Science', semester: 2, enrolled: 88, capacity: 120 },
  { id: 'c5', code: 'CS305', title: 'Computer Networks', units: 2, level: 300, type: 'elective', prerequisite: 'CS201', department: 'Computer Science', semester: 2, enrolled: 54, capacity: 80 },
  { id: 'c6', code: 'CS306', title: 'Artificial Intelligence', units: 3, level: 300, type: 'elective', prerequisite: null, department: 'Computer Science', semester: 2, enrolled: 76, capacity: 100 },
  { id: 'c7', code: 'CS307', title: 'Human-Computer Interaction', units: 2, level: 300, type: 'elective', prerequisite: null, department: 'Computer Science', semester: 2, enrolled: 41, capacity: 80 },
  { id: 'c8', code: 'MTH301', title: 'Numerical Methods', units: 2, level: 300, type: 'elective', prerequisite: 'MTH201', department: 'Computer Science', semester: 2, enrolled: 38, capacity: 80 },
]

export const STUDENT: Student = {
  id: 's1',
  name: 'Obika Izuchukwu Victor',
  matric: 'CS/2022/1310',
  email: 'obika.cs2022@caritas.edu.ng',
  phone: '+234 803 000 0000',
  level: 300,
  cgpa: 3.62,
  department: 'Computer Science',
  faculty: 'Natural Sciences',
  entryYear: '2022/2023',
  completedCourses: ['CS101', 'CS102', 'CS201', 'CS202', 'CS203', 'MTH101', 'MTH201'],
  avatar: 'OI',
}

export const ADMIN = {
  id: 'a1',
  name: 'Dr. Emmanuel Ugwu',
  staffId: 'HOD/CS/001',
  role: 'Head of Department',
  department: 'Computer Science',
  avatar: 'EU',
}

export const RECOMMENDED_COURSES = ['CS301', 'CS302', 'CS303', 'CS304', 'CS306']

export const ALL_STUDENTS = [
  { id: 's1', name: 'Obika Izuchukwu Victor', matric: 'CS/2022/1310', level: 300, cgpa: 3.62, status: 'pending' as const, courses: [], units: 0 },
  { id: 's2', name: 'Amaka Okonkwo Grace', matric: 'CS/2022/1289', level: 300, cgpa: 4.10, status: 'approved' as const, courses: ['CS301', 'CS302', 'CS303', 'CS304', 'CS306'], units: 14 },
  { id: 's3', name: 'Chukwudi Eze Favour', matric: 'CS/2021/0944', level: 400, cgpa: 3.28, status: 'approved' as const, courses: ['CS401', 'CS402', 'CS403'], units: 9 },
  { id: 's4', name: 'Ngozi Adaeze Chisom', matric: 'CS/2022/1301', level: 300, cgpa: 2.95, status: 'pending' as const, courses: ['CS301', 'CS303', 'CS307'], units: 8 },
  { id: 's5', name: 'Emmanuel Obi Chibundo', matric: 'CS/2023/1501', level: 200, cgpa: 3.75, status: 'approved' as const, courses: ['CS201', 'CS202'], units: 6 },
  { id: 's6', name: 'Chidinma Nwosu Adaora', matric: 'CS/2022/1332', level: 300, cgpa: 3.45, status: 'rejected' as const, courses: ['CS301', 'CS305'], units: 5 },
  { id: 's7', name: 'Ifeanyi Okeke Blessed', matric: 'CS/2021/0921', level: 400, cgpa: 2.80, status: 'pending' as const, courses: ['CS401', 'CS404'], units: 6 },
]

export const REGISTRATION_HISTORY = [
  { session: '2024/2025', semester: '1st', courses: 6, units: 18, status: 'approved' as const },
  { session: '2023/2024', semester: '2nd', courses: 6, units: 17, status: 'approved' as const },
  { session: '2023/2024', semester: '1st', courses: 5, units: 16, status: 'approved' as const },
  { session: '2022/2023', semester: '2nd', courses: 5, units: 15, status: 'approved' as const },
]

export const MAX_UNITS = 18
export const CURRENT_SESSION = '2024/2025'
export const CURRENT_SEMESTER = 2
export const REG_DEADLINE = 'February 15, 2025'
