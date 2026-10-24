import { Response } from 'express';
import { prisma } from '../config/db';
import { AuthRequest } from '../middleware/auth.middleware';

export const getTeacherDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const teacher = await prisma.teacher.findUnique({
      where: { userId: req.user?.id },
      include: { department: true, courses: { include: { subjects: true } } }
    });

    if (!teacher) return res.status(404).json({ success: false, message: 'Teacher profile not found' });

    const totalStudents = await prisma.student.count({
      where: { departmentId: teacher.departmentId }
    });

    const activeAssignments = await prisma.assignment.count();
    const uploadedMaterials = await prisma.studyMaterial.count();

    return res.json({
      success: true,
      data: {
        profile: teacher,
        metrics: {
          totalStudents,
          assignedCoursesCount: teacher.courses.length,
          activeAssignments,
          uploadedMaterials
        },
        courses: teacher.courses
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const markAttendance = async (req: AuthRequest, res: Response) => {
  try {
    const { studentId, subjectId, date, status } = req.body;
    if (!studentId || !subjectId || !status) {
      return res.status(400).json({ success: false, message: 'Missing parameters' });
    }

    const attendance = await prisma.attendance.create({
      data: {
        studentId,
        subjectId,
        date: date ? new Date(date) : new Date(),
        status
      }
    });

    return res.json({ success: true, message: 'Attendance recorded successfully', data: attendance });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const submitResult = async (req: AuthRequest, res: Response) => {
  try {
    const { symbolNumber, studentId, semesterId, subjectId, marksObtained, totalMarks, grade, gpa } = req.body;

    const result = await prisma.result.create({
      data: {
        symbolNumber,
        studentId,
        semesterId,
        subjectId,
        marksObtained: parseFloat(marksObtained),
        totalMarks: parseFloat(totalMarks || 100),
        grade,
        gpa: parseFloat(gpa)
      }
    });

    return res.json({ success: true, message: 'Student exam result published', data: result });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createAssignment = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, dueDate, courseId, subjectId, fileUrl } = req.body;

    const assignment = await prisma.assignment.create({
      data: {
        title,
        description,
        dueDate: new Date(dueDate),
        courseId,
        subjectId,
        fileUrl
      }
    });

    return res.json({ success: true, message: 'Assignment created successfully', data: assignment });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const uploadStudyMaterial = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, type, fileUrl, courseId, subjectId } = req.body;

    const material = await prisma.studyMaterial.create({
      data: {
        title,
        description,
        type: type || 'Notes',
        fileUrl,
        courseId,
        subjectId
      }
    });

    return res.json({ success: true, message: 'Study material uploaded successfully', data: material });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
