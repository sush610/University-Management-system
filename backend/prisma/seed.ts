import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting University Database Seeding...');

  // Password hashes
  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const teacherPassword = await bcrypt.hash('Teacher@123', 10);
  const studentPassword = await bcrypt.hash('Student@123', 10);

  // 1. Create Departments
  const cseDept = await prisma.department.upsert({
    where: { code: 'CSE' },
    update: {},
    create: {
      code: 'CSE',
      name: 'Department of Computer Science & Engineering',
      description: 'Pioneering innovation in artificial intelligence, software systems, and computing infrastructure.',
      building: 'Alan Turing Science Block'
    }
  });

  const eeeDept = await prisma.department.upsert({
    where: { code: 'EEE' },
    update: {},
    create: {
      code: 'EEE',
      name: 'Department of Electrical & Electronics',
      description: 'Advanced research in robotics, microelectronics, power grids, and embedded IoT systems.',
      building: 'Nikola Tesla Building'
    }
  });

  const bbaDept = await prisma.department.upsert({
    where: { code: 'BBA' },
    update: {},
    create: {
      code: 'BBA',
      name: 'School of Business Administration',
      description: 'Fostering global corporate leaders, entrepreneurial mindsets, and financial strategists.',
      building: 'Leadership Hall'
    }
  });

  // 2. Create Laboratories
  await prisma.laboratory.createMany({
    data: [
      { name: 'AI & Deep Learning Robotics Lab', code: 'CSE-LAB-01', capacity: 45, departmentId: cseDept.id },
      { name: 'Cloud Computing & Cyber Security Center', code: 'CSE-LAB-02', capacity: 50, departmentId: cseDept.id },
      { name: 'VLSI & Microelectronics Lab', code: 'EEE-LAB-01', capacity: 35, departmentId: eeeDept.id }
    ]
  });

  // 3. Create Users & Profiles
  // Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@university.edu' },
    update: {},
    create: {
      email: 'admin@university.edu',
      password: adminPassword,
      role: 'ADMIN',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
    }
  });

  // Teacher User 1
  const teacherUser1 = await prisma.user.upsert({
    where: { email: 'teacher@university.edu' },
    update: {},
    create: {
      email: 'teacher@university.edu',
      password: teacherPassword,
      role: 'TEACHER',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
      teacherProfile: {
        create: {
          employeeId: 'EMP-CSE-101',
          firstName: 'Dr. Sarah',
          lastName: 'Jenkins',
          designation: 'Senior Professor & HOD',
          qualification: 'Ph.D. in Computer Science (MIT)',
          phone: '+1 (555) 234-5678',
          departmentId: cseDept.id
        }
      }
    }
  });

  const teacher1 = await prisma.teacher.findUnique({ where: { userId: teacherUser1.id } });

  // Semesters
  const sem1 = await prisma.semester.upsert({
    where: { id: 'sem-1' },
    update: {},
    create: { id: 'sem-1', number: 1, name: 'Semester 1', academicYear: '2024-2025', isCurrent: false }
  });

  const sem6 = await prisma.semester.upsert({
    where: { id: 'sem-6' },
    update: {},
    create: { id: 'sem-6', number: 6, name: 'Semester 6', academicYear: '2025-2026', isCurrent: true }
  });

  // Student User 1
  const studentUser1 = await prisma.user.upsert({
    where: { email: 'student@university.edu' },
    update: {},
    create: {
      email: 'student@university.edu',
      password: studentPassword,
      role: 'STUDENT',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
      studentProfile: {
        create: {
          rollNo: '2024-CSE-01',
          symbolNumber: 'CS-2024-001',
          firstName: 'John',
          lastName: 'Doe',
          batch: '2022-2026',
          cgpa: 3.85,
          phone: '+1 (555) 987-6543',
          address: '42 University Heights, Innovation Campus',
          emergencyContact: '+1 (555) 111-2222',
          departmentId: cseDept.id,
          semesterId: sem6.id,
          qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CS-2024-001'
        }
      }
    }
  });

  const student1 = await prisma.student.findUnique({ where: { userId: studentUser1.id } });

  // 4. Create Courses & Subjects
  const btechCourse = await prisma.course.upsert({
    where: { code: 'CS-BTECH' },
    update: {},
    create: {
      code: 'CS-BTECH',
      title: 'B.Tech in Computer Science & Engineering',
      description: 'Comprehensive 4-year undergraduate program covering full-stack web, cloud, systems, algorithms, and AI.',
      credits: 160,
      duration: '4 Years (8 Semesters)',
      level: 'Undergraduate',
      fee: 4500,
      departmentId: cseDept.id,
      teacherId: teacher1?.id
    }
  });

  const dsSubject = await prisma.subject.upsert({
    where: { code: 'CSE-301' },
    update: {},
    create: {
      code: 'CSE-301',
      title: 'Data Structures & Algorithms',
      credits: 4,
      courseId: btechCourse.id,
      semesterId: sem6.id
    }
  });

  const webSubject = await prisma.subject.upsert({
    where: { code: 'CSE-302' },
    update: {},
    create: {
      code: 'CSE-302',
      title: 'Modern Web Engineering & Cloud Architecture',
      credits: 4,
      courseId: btechCourse.id,
      semesterId: sem6.id
    }
  });

  const aiSubject = await prisma.subject.upsert({
    where: { code: 'CSE-303' },
    update: {},
    create: {
      code: 'CSE-303',
      title: 'Artificial Intelligence & Neural Networks',
      credits: 4,
      courseId: btechCourse.id,
      semesterId: sem6.id
    }
  });

  // 5. Enrollments & Results for Student 1
  if (student1) {
    await prisma.enrollment.createMany({
      data: [
        { studentId: student1.id, subjectId: dsSubject.id },
        { studentId: student1.id, subjectId: webSubject.id },
        { studentId: student1.id, subjectId: aiSubject.id }
      ]
    });

    // Seed Marksheet Results
    await prisma.result.createMany({
      data: [
        {
          symbolNumber: 'CS-2024-001',
          studentId: student1.id,
          semesterId: sem6.id,
          subjectId: dsSubject.id,
          marksObtained: 94.5,
          totalMarks: 100,
          grade: 'A+',
          gpa: 4.0
        },
        {
          symbolNumber: 'CS-2024-001',
          studentId: student1.id,
          semesterId: sem6.id,
          subjectId: webSubject.id,
          marksObtained: 89.0,
          totalMarks: 100,
          grade: 'A',
          gpa: 3.75
        },
        {
          symbolNumber: 'CS-2024-001',
          studentId: student1.id,
          semesterId: sem6.id,
          subjectId: aiSubject.id,
          marksObtained: 91.0,
          totalMarks: 100,
          grade: 'A+',
          gpa: 4.0
        }
      ]
    });

    // Attendance Records
    await prisma.attendance.createMany({
      data: [
        { date: new Date('2026-03-01'), status: 'PRESENT', studentId: student1.id, subjectId: dsSubject.id },
        { date: new Date('2026-03-02'), status: 'PRESENT', studentId: student1.id, subjectId: webSubject.id },
        { date: new Date('2026-03-03'), status: 'PRESENT', studentId: student1.id, subjectId: aiSubject.id },
        { date: new Date('2026-03-04'), status: 'LATE', studentId: student1.id, subjectId: dsSubject.id }
      ]
    });

    // Student Fees
    await prisma.fee.createMany({
      data: [
        { studentId: student1.id, title: 'Spring 2026 Tuition Fee', amount: 2250, dueDate: new Date('2026-04-15'), status: 'PAID', paymentDate: new Date('2026-03-10') },
        { studentId: student1.id, title: 'Lab & Computer Facility Charge', amount: 350, dueDate: new Date('2026-05-01'), status: 'PENDING' }
      ]
    });

    // Library Records
    await prisma.library.createMany({
      data: [
        { studentId: student1.id, bookTitle: 'Introduction to Algorithms (CLRS)', author: 'Cormen et al.', isbn: '978-0262033848', dueDate: new Date('2026-04-20'), isReturned: false },
        { studentId: student1.id, bookTitle: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', isbn: '978-1449373320', dueDate: new Date('2026-03-25'), isReturned: true }
      ]
    });
  }

  // 6. Seed Assignments, Study Materials & PYQs
  await prisma.assignment.create({
    data: {
      title: 'Assignment 1: Distributed Systems Graph Algorithms Implementation',
      description: 'Implement Dijkstra and PageRank algorithm in C++ / TypeScript with benchmark logs.',
      dueDate: new Date('2026-04-30'),
      courseId: btechCourse.id,
      subjectId: dsSubject.id,
      fileUrl: '/docs/assignment1_ds.pdf'
    }
  });

  await prisma.studyMaterial.createMany({
    data: [
      { title: 'Lecture Notes 01: Dynamic Programming & Binary Search Trees', description: 'Comprehensive notes covering AVL trees, B-Trees, and DP memoization.', type: 'Notes', fileUrl: '/docs/notes_dp.pdf', courseId: btechCourse.id, subjectId: dsSubject.id },
      { title: 'Lab Manual: React & Next.js Architecture Lab', description: 'Step-by-step guide for SSR, ISR, and dynamic REST client integration.', type: 'LabManual', fileUrl: '/docs/lab_web.pdf', courseId: btechCourse.id, subjectId: webSubject.id }
    ]
  });

  await prisma.pastQuestion.createMany({
    data: [
      { title: '2025 Final Examination - Data Structures', year: 2025, semesterNo: 6, fileUrl: '/docs/pyq_ds_2025.pdf', subjectId: dsSubject.id },
      { title: '2024 Mid-Term Examination - Web Engineering', year: 2024, semesterNo: 6, fileUrl: '/docs/pyq_web_2024.pdf', subjectId: webSubject.id }
    ]
  });

  // 7. Seed Notices, Events & Gallery
  await prisma.notice.createMany({
    data: [
      { title: 'Publishing of End-Semester Examination Routine 2026', content: 'The final examination schedule for all B.Tech and BBA branches has been finalized.', category: 'Exam', targetRole: 'ALL', isPinned: true },
      { title: 'Annual International Tech Symposium - Hackathon Registration Open', content: 'Submit your 4-member team for the 36-hour hackathon with cash rewards up to $10,000.', category: 'Event', targetRole: 'STUDENT', isPinned: true },
      { title: 'Faculty Research Grant Applications Open', content: 'Departmental faculty members can apply for Q2 research and equipment grants.', category: 'Academic', targetRole: 'TEACHER', isPinned: false }
    ]
  });

  await prisma.event.createMany({
    data: [
      { title: 'TechExpo 2026: Next-Gen AI & Robotics Showcase', description: 'Interactive exhibits featuring autonomous drones, quantum algorithms, and humanoid robots.', location: 'Main Auditorium', date: new Date('2026-04-12'), image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600' },
      { title: 'Annual Cultural Convocation & Music Festival', description: 'Celebrating academic excellence and international student diversity with performances.', location: 'Grand Amphitheater', date: new Date('2026-05-20'), image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600' }
    ]
  });

  await prisma.gallery.createMany({
    data: [
      { title: 'State-of-the-Art Artificial Intelligence Lab', category: 'Lab', type: 'PHOTO', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600' },
      { title: 'Central University Library & Study Commons', category: 'Campus', type: 'PHOTO', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600' },
      { title: 'Inter-University Basketball Tournament 2025', category: 'Sports', type: 'PHOTO', url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600' }
    ]
  });

  await prisma.download.createMany({
    data: [
      { title: 'B.Tech Computer Science Syllabus (2024-2028 Batch)', category: 'Syllabus', fileUrl: '/downloads/cse_syllabus.pdf' },
      { title: 'Official Academic Calendar 2025-2026', category: 'Calendar', fileUrl: '/downloads/academic_calendar.pdf' },
      { title: 'Student Transcript / Migration Application Form', category: 'Form', fileUrl: '/downloads/transcript_form.pdf' }
    ]
  });

  console.log('✅ University Management Database Seeding Completed Successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding Failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
