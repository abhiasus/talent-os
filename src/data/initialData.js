const initialData = {
  institute: {
    name: "PMC College",
    location: "Hosur, Tamil Nadu",
    email: "pmc@college.ac.in",
    phone: "+91 98765 43210",
    plan: "TalentOS Per Student Monthly",
    nextBilling: "15 Nov 2026",
    billingStudents: "3",
  },
  base: { students: 1245, faculty: 115, courses: 43 },

  students: [
    { id: 1, name: "Rahul S", course: "B.Tech CSE", email: "rahul@mail.com", phone: "9876500001" },
    { id: 2, name: "Priya M", course: "B.Sc Maths", email: "priya@mail.com", phone: "9876500002" },
    { id: 3, name: "Arun K", course: "MBA", email: "arun@mail.com", phone: "9876500003" },
    { id: 4, name: "Sneha R", course: "B.Com", email: "sneha@mail.com", phone: "9876500004" },
    { id: 5, name: "Vijay P", course: "B.Tech ECE", email: "vijay@mail.com", phone: "9876500005" },
  ],
  faculty: [
    { id: 1, name: "Dr. Priya Sharma", department: "Mathematics", email: "priya@pmc.ac.in", phone: "9876511111" },
    { id: 2, name: "Prof. Ramesh", department: "Computer Science", email: "ramesh@pmc.ac.in", phone: "9876522222" },
    { id: 3, name: "Dr. Anitha", department: "Commerce", email: "anitha@pmc.ac.in", phone: "9876533333" },
    { id: 4, name: "Prof. Suresh", department: "Electronics", email: "suresh@pmc.ac.in", phone: "9876544444" },
    { id: 5, name: "Dr. Kavitha", department: "Management", email: "kavitha@pmc.ac.in", phone: "9876555555" },
  ],
  courses: [
    { id: 1, name: "B.Tech CSE", code: "CSE101", duration: "4 Years" },
    { id: 2, name: "B.Sc Maths", code: "MAT101", duration: "3 Years" },
    { id: 3, name: "MBA", code: "MBA101", duration: "2 Years" },
    { id: 4, name: "B.Com", code: "COM101", duration: "3 Years" },
    { id: 5, name: "B.Tech ECE", code: "ECE101", duration: "4 Years" },
  ],
  batches: [
    { id: 1, name: "CSE - 2026", course: "B.Tech CSE", year: "2026", strength: "60" },
    { id: 2, name: "MBA - 2026", course: "MBA", year: "2026", strength: "40" },
  ],
  attendance: [], // empty -> card shows 96.5% until real records are added
  exams: [
    { id: 1, title: "Monthly Exam", subject: "Data Structures", date: "2026-11-15", time: "09:00" },
  ],
  results: [
    { id: 1, student: "Rahul S", exam: "Monthly Exam", marks: "88", grade: "A" },
  ],
  fees: [
    { id: 1, student: "Rahul S", amount: "50000", status: "Paid" },
    { id: 2, student: "Priya M", amount: "45000", status: "Pending" },
  ],
  notifications: [
    { id: 1, title: "Fee due reminder", message: "November fees pending for 12 students", status: "Unread" },
    { id: 2, title: "Exam timetable", message: "Monthly exam timetable published", status: "Unread" },
    { id: 3, title: "Faculty meeting", message: "Academic review on 20 Nov", status: "Unread" },
  ],
  events: [
    { id: 1, title: "Monthly Exam", description: "Data Structures", date: "2026-11-15", time: "09:00" },
    { id: 2, title: "Faculty Meeting", description: "Academic Review", date: "2026-11-20", time: "11:00" },
    { id: 3, title: "Fee Payment Deadline", description: "November Batch", date: "2026-11-30", time: "17:00" },
  ],
  activities: [
    { id: 1, type: "student", title: "New student registered", sub: "Rahul S - B.Tech CSE", time: "2 min ago" },
    { id: 2, type: "fee", title: "Fee payment received", sub: "₹50,000 - Receipt #TOS-202610-7854", time: "5 min ago" },
    { id: 3, type: "faculty", title: "New faculty added", sub: "Dr. Priya Sharma - Mathematics", time: "12 min ago" },
    { id: 4, type: "exam", title: "Exam scheduled", sub: "Data Structures - 15 Nov 2026", time: "1 hour ago" },
  ],
};

export default initialData;