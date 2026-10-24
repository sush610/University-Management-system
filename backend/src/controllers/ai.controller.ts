import { Request, Response } from 'express';

export const askAiAssistant = async (req: Request, res: Response) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Query is required' });
    }

    const lowerQuery = query.toLowerCase();
    let response = "I am the University AI Assistant. I can help you with course details, admissions, exam schedules, fee structure, and campus services!";

    if (lowerQuery.includes('admission') || lowerQuery.includes('apply') || lowerQuery.includes('eligibility')) {
      response = "Undergraduate & Graduate admissions for Academic Year 2026-2027 are currently OPEN. Eligibility requires a minimum 60% aggregate score in secondary education. You can submit your online application directly via our Admissions Portal!";
    } else if (lowerQuery.includes('fee') || lowerQuery.includes('cost') || lowerQuery.includes('tuition')) {
      response = "B.Tech Computer Science tuition fee is $4,500 per semester. Lab & computer facilities fees are $350 per term. Scholarships are available for top 5% CGPA achievers.";
    } else if (lowerQuery.includes('exam') || lowerQuery.includes('result') || lowerQuery.includes('marksheet')) {
      response = "End-Semester Examinations are scheduled to commence in May 2026. You can look up official marksheets and transcripts by entering your Symbol Number in the Public Results tab or logging into the Student Portal.";
    } else if (lowerQuery.includes('course') || lowerQuery.includes('program') || lowerQuery.includes('department')) {
      response = "We offer 25+ accredited programs across Computer Science & Engineering (CSE), Electrical Engineering (EEE), and Business Administration (BBA).";
    } else if (lowerQuery.includes('contact') || lowerQuery.includes('phone') || lowerQuery.includes('address')) {
      response = "University Registrar Office: +1 (555) 019-2831. Email: registrar@university.edu. Address: 42 Innovation Parkway, Tech Campus Block A.";
    }

    return res.json({
      success: true,
      data: {
        query,
        response,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
