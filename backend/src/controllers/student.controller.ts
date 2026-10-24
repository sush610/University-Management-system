import { Response } from 'express';
import { prisma } from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware';

export const getStudentDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const student = await prisma.student.findUnique({
      where: { userId },
      include: {
        department: true,
        semester: true,
        fees: true,
        libraryBooks: true,
        results: { include: { subject: true } },
        attendances: { include: { subject: true } }
      }
    });

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    // Calculate attendance percentage
    const totalAttendances = student.attendances.length;
    const presentCount = student.attendances.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length;
    const attendancePercentage = totalAttendances > 0 ? ((presentCount / totalAttendances) * 100).toFixed(1) : '100.0';

    // Fetch active assignments & notices
    const assignments = await prisma.assignment.findMany({
      take: 5,
      orderBy: { dueDate: 'asc' },
      include: { subject: true }
    });

    const notices = await prisma.notice.findMany({
      take: 5,
      orderBy: { publishedAt: 'desc' }
    });

    return res.json({
      success: true,
      data: {
        profile: student,
        metrics: {
          cgpa: student.cgpa,
          attendancePercentage: `${attendancePercentage}%`,
          pendingFeesCount: student.fees.filter(f => f.status !== 'PAID').length,
          issuedBooksCount: student.libraryBooks.filter(b => !b.isReturned).length
        },
        assignments,
        notices
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentResults = async (req: AuthRequest, res: Response) => {
  try {
    const student = await prisma.student.findUnique({ where: { userId: req.user?.id } });
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const results = await prisma.result.findMany({
      where: { studentId: student.id },
      include: { subject: true, semester: true },
      orderBy: { publishedAt: 'desc' }
    });

    return res.json({ success: true, data: results });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getStudentAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const student = await prisma.student.findUnique({ where: { userId: req.user?.id } });
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const attendances = await prisma.attendance.findMany({
      where: { studentId: student.id },
      include: { subject: true },
      orderBy: { date: 'desc' }
    });

    return res.json({ success: true, data: attendances });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getDigitalIDCard = async (req: AuthRequest, res: Response) => {
  try {
    const student = await prisma.student.findUnique({
      where: { userId: req.user?.id },
      include: { department: true, semester: true }
    });

    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const verificationPayload = {
      institution: 'Global University of Technology',
      symbolNumber: student.symbolNumber,
      rollNo: student.rollNo,
      name: `${student.firstName} ${student.lastName}`,
      department: student.department.name,
      validUntil: '2028-06-30'
    };

    return res.json({
      success: true,
      data: {
        student,
        verificationPayload,
        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(verificationPayload))}`
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
