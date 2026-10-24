import { Request, Response } from 'express';
import { prisma } from '../config/db';

export const getPublicStats = async (req: Request, res: Response) => {
  try {
    const [coursesCount, studentsCount, teachersCount, departmentsCount] = await Promise.all([
      prisma.course.count(),
      prisma.student.count(),
      prisma.teacher.count(),
      prisma.department.count()
    ]);

    const latestNotices = await prisma.notice.findMany({
      take: 5,
      orderBy: { publishedAt: 'desc' }
    });

    const featuredCourses = await prisma.course.findMany({
      take: 6,
      include: { department: true }
    });

    const events = await prisma.event.findMany({
      take: 4,
      orderBy: { date: 'asc' }
    });

    const gallery = await prisma.gallery.findMany({
      take: 6,
      orderBy: { createdAt: 'desc' }
    });

    return res.json({
      success: true,
      data: {
        stats: {
          courses: coursesCount,
          students: studentsCount,
          teachers: teachersCount,
          departments: departmentsCount,
          placementRate: '96.4%'
        },
        latestNotices,
        featuredCourses,
        events,
        gallery
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPublicCourses = async (req: Request, res: Response) => {
  try {
    const { level, departmentId } = req.query;
    const whereClause: any = {};
    if (level) whereClause.level = String(level);
    if (departmentId) whereClause.departmentId = String(departmentId);

    const courses = await prisma.course.findMany({
      where: whereClause,
      include: { department: true, teacher: true, subjects: true }
    });

    return res.json({ success: true, data: courses });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const lookupResultBySymbol = async (req: Request, res: Response) => {
  try {
    const { symbolNumber } = req.query;

    if (!symbolNumber) {
      return res.status(400).json({ success: false, message: 'Symbol number is required' });
    }

    const student = await prisma.student.findUnique({
      where: { symbolNumber: String(symbolNumber) },
      include: { department: true, semester: true }
    });

    if (!student) {
      return res.status(404).json({ success: false, message: 'No examination record found for this symbol number' });
    }

    const results = await prisma.result.findMany({
      where: { symbolNumber: String(symbolNumber) },
      include: { subject: true, semester: true }
    });

    // Calculate semester GPA & total marks
    const totalObtained = results.reduce((acc, curr) => acc + curr.marksObtained, 0);
    const totalPossible = results.reduce((acc, curr) => acc + curr.totalMarks, 0);
    const totalGpaSum = results.reduce((acc, curr) => acc + curr.gpa, 0);
    const gpa = results.length > 0 ? (totalGpaSum / results.length).toFixed(2) : '0.00';

    return res.json({
      success: true,
      data: {
        student: {
          name: `${student.firstName} ${student.lastName}`,
          symbolNumber: student.symbolNumber,
          rollNo: student.rollNo,
          batch: student.batch,
          department: student.department.name,
          semester: student.semester.name
        },
        summary: {
          totalObtained,
          totalPossible,
          gpa: parseFloat(gpa),
          status: parseFloat(gpa) >= 2.0 ? 'PASSED' : 'FAILED'
        },
        results,
        verificationQr: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=VERIFIED_RESULT_${student.symbolNumber}_GPA_${gpa}`
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const submitAdmission = async (req: Request, res: Response) => {
  try {
    const { applicantName, email, phone, program, previousSchool, percentage, documentUrl } = req.body;

    if (!applicantName || !email || !program) {
      return res.status(400).json({ success: false, message: 'Applicant name, email and program are required' });
    }

    const admission = await prisma.admission.create({
      data: {
        applicantName,
        email,
        phone,
        program,
        previousSchool: previousSchool || 'N/A',
        percentage: parseFloat(percentage || 0),
        documentUrl
      }
    });

    return res.json({
      success: true,
      message: 'Admission Application submitted successfully! Application tracking ID generated.',
      data: admission
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const submitEnquiry = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message, type } = req.body;

    const enquiry = await prisma.enquiry.create({
      data: {
        name,
        email,
        phone,
        subject,
        message,
        type: type || 'GENERAL'
      }
    });

    return res.json({ success: true, message: 'Enquiry submitted successfully', data: enquiry });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPublicNotices = async (req: Request, res: Response) => {
  try {
    const { category, search } = req.query;
    const whereClause: any = {};
    if (category && category !== 'ALL') whereClause.category = String(category);
    if (search) {
      whereClause.OR = [
        { title: { contains: String(search) } },
        { content: { contains: String(search) } }
      ];
    }

    const notices = await prisma.notice.findMany({
      where: whereClause,
      orderBy: { publishedAt: 'desc' }
    });

    return res.json({ success: true, data: notices });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getPublicDownloads = async (req: Request, res: Response) => {
  try {
    const downloads = await prisma.download.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return res.json({ success: true, data: downloads });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
