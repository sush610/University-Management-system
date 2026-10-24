import { Response } from 'express';
import { prisma } from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware';

export const getAdminDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const [totalStudents, totalTeachers, totalCourses, totalDepartments, pendingAdmissions, totalRevenue] = await Promise.all([
      prisma.student.count(),
      prisma.teacher.count(),
      prisma.course.count(),
      prisma.department.count(),
      prisma.admission.count({ where: { status: 'PENDING' } }),
      prisma.fee.aggregate({
        where: { status: 'PAID' },
        _sum: { amount: true }
      })
    ]);

    const recentLogs = await prisma.auditLog.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' }
    });

    const recentAdmissions = await prisma.admission.findMany({
      take: 5,
      orderBy: { appliedAt: 'desc' }
    });

    return res.json({
      success: true,
      data: {
        metrics: {
          totalStudents,
          totalTeachers,
          totalCourses,
          totalDepartments,
          pendingAdmissions,
          revenuePaid: totalRevenue._sum.amount || 0
        },
        recentLogs,
        recentAdmissions
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllStudents = async (req: AuthRequest, res: Response) => {
  try {
    const students = await prisma.student.findMany({
      include: { user: true, department: true, semester: true },
      orderBy: { rollNo: 'asc' }
    });
    return res.json({ success: true, data: students });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllTeachers = async (req: AuthRequest, res: Response) => {
  try {
    const teachers = await prisma.teacher.findMany({
      include: { user: true, department: true },
      orderBy: { employeeId: 'asc' }
    });
    return res.json({ success: true, data: teachers });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateAdmissionStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // APPROVED or REJECTED

    const admission = await prisma.admission.update({
      where: { id },
      data: { status }
    });

    return res.json({ success: true, message: `Admission ${status.toLowerCase()}`, data: admission });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createNotice = async (req: AuthRequest, res: Response) => {
  try {
    const { title, content, category, targetRole, isPinned, fileUrl } = req.body;

    const notice = await prisma.notice.create({
      data: {
        title,
        content,
        category: category || 'General',
        targetRole: targetRole || 'ALL',
        isPinned: isPinned || false,
        fileUrl
      }
    });

    return res.json({ success: true, message: 'Notice published successfully', data: notice });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
