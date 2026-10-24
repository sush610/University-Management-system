'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  User, Award, Calendar, BookOpen, Clock, FileText, CheckCircle2,
  QrCode, Download, ShieldCheck, DollarSign, Bell, Search, Printer
} from 'lucide-react';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'RESULTS' | 'TIMETABLE' | 'DIGITAL_ID' | 'PYQ' | 'MATERIALS' | 'FEES'>('OVERVIEW');

  const student = {
    name: 'John Doe',
    rollNo: '2024-CSE-01',
    symbolNumber: 'CS-2024-001',
    batch: '2022-2026',
    department: 'Department of Computer Science & Engineering',
    semester: 'Semester 6',
    cgpa: 3.85,
    attendance: '94.2%',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=CS-2024-001'
  };

  const pyqList = [
    { title: '2025 Final Examination - Data Structures', year: 2025, subject: 'CSE-301 Data Structures', fileUrl: '/docs/pyq_ds_2025.pdf' },
    { title: '2024 Mid-Term Examination - Web Engineering', year: 2024, subject: 'CSE-302 Web Engineering', fileUrl: '/docs/pyq_web_2024.pdf' }
  ];

  const materials = [
    { title: 'Lecture Notes 01: Dynamic Programming & Binary Trees', type: 'PDF Notes', size: '3.2 MB' },
    { title: 'Lab Manual: Next.js & REST Client Architecture', type: 'Lab Manual', size: '1.8 MB' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Student Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-2xl border-2 border-sky-400 object-cover shadow-md" />
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl font-bold">{student.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold border border-sky-500/30">
                {student.semester}
              </span>
            </div>
            <p className="text-xs text-slate-300">{student.department}</p>
            <p className="text-[11px] text-slate-400 font-mono">Roll: {student.rollNo} • Symbol: {student.symbolNumber}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-center">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md px-4">
            <span className="text-[10px] text-slate-300 uppercase block font-semibold">Overall CGPA</span>
            <span className="text-xl font-extrabold text-sky-400">{student.cgpa}</span>
          </div>
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md px-4">
            <span className="text-[10px] text-slate-300 uppercase block font-semibold">Attendance</span>
            <span className="text-xl font-extrabold text-emerald-400">{student.attendance}</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2 overflow-x-auto text-xs font-bold">
        {[
          { id: 'OVERVIEW', label: 'Dashboard Overview', icon: BookOpen },
          { id: 'RESULTS', label: 'Academic Marksheets', icon: Award },
          { id: 'DIGITAL_ID', label: 'Digital ID Card (QR)', icon: QrCode },
          { id: 'TIMETABLE', label: 'Class Routine', icon: Calendar },
          { id: 'PYQ', label: 'Past Year Papers', icon: FileText },
          { id: 'MATERIALS', label: 'Study Materials', icon: Download },
          { id: 'FEES', label: 'Fee Summary', icon: DollarSign }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition shrink-0 ${
                activeTab === tab.id
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content 1: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between">
                <span>Active Assignments</span>
                <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-600 text-[10px]">Due Soon</span>
              </h3>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">CSE-301: Graph Algorithms Dijkstra Implementation</p>
              <p className="text-[11px] text-slate-400">Due: April 30, 2026</p>
              <button onClick={() => alert('Assignment submission window opened!')} className="w-full py-2 rounded-xl bg-sky-600 text-white font-bold text-xs">
                Submit Assignment PDF
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Library Status</h3>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">1 Book Issued currently</p>
              <p className="text-[11px] text-slate-400">Introduction to Algorithms (CLRS) • Due April 20</p>
              <span className="inline-block text-[10px] text-emerald-500 font-bold">No Overdue Fines</span>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Semester Fee Status</h3>
              <p className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">Tuition Fee PAID ($2,250)</p>
              <p className="text-[11px] text-slate-400">Lab charge pending: $350</p>
              <button onClick={() => alert('Redirecting to online fee payment gateway...')} className="w-full py-2 rounded-xl bg-slate-800 text-white font-bold text-xs">
                Pay Remaining Fee
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 2: RESULTS */}
      {activeTab === 'RESULTS' && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Semester 6 Marksheet Transcript</h2>
            <button onClick={() => window.print()} className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold flex items-center space-x-2">
              <Printer className="w-4 h-4" />
              <span>Download Transcript PDF</span>
            </button>
          </div>

          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase">
                <th className="py-2">Subject Code</th>
                <th className="py-2">Subject Title</th>
                <th className="py-2">Marks</th>
                <th className="py-2">Grade</th>
                <th className="py-2">GPA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              <tr>
                <td className="py-3 font-bold text-sky-600">CSE-301</td>
                <td>Data Structures & Algorithms</td>
                <td>94.5 / 100</td>
                <td>A+</td>
                <td>4.00</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-sky-600">CSE-302</td>
                <td>Modern Web Engineering & Cloud Architecture</td>
                <td>89.0 / 100</td>
                <td>A</td>
                <td>3.75</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-sky-600">CSE-303</td>
                <td>Artificial Intelligence & Neural Networks</td>
                <td>91.0 / 100</td>
                <td>A+</td>
                <td>4.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Tab Content 3: DIGITAL ID */}
      {activeTab === 'DIGITAL_ID' && (
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-6 text-center">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <span className="font-extrabold text-sky-400 text-sm">GLOBAL UNIVERSITY DIGITAL ID</span>
            <span className="text-[10px] text-emerald-400 font-bold uppercase">VERIFIED SCHOLAR</span>
          </div>

          <img src={student.avatar} alt={student.name} className="w-24 h-24 rounded-full mx-auto border-4 border-sky-500 shadow-lg object-cover" />

          <div className="space-y-1">
            <h2 className="text-xl font-bold">{student.name}</h2>
            <p className="text-xs text-sky-300 font-semibold">{student.department}</p>
            <p className="text-[11px] text-slate-400">Roll: {student.rollNo} • Symbol: {student.symbolNumber}</p>
          </div>

          <div className="p-4 rounded-2xl bg-white text-slate-900 inline-block shadow-inner">
            <img src={student.qrCodeUrl} alt="QR Code" className="w-36 h-36 mx-auto" />
            <span className="text-[10px] font-bold text-slate-500 block mt-2">Scan QR for Campus Gate Verification</span>
          </div>

          <div className="pt-2 text-[10px] text-slate-500">
            Valid until June 30, 2028 • Issued by Registrar Office
          </div>
        </div>
      )}

      {/* Tab Content 4: TIMETABLE */}
      {activeTab === 'TIMETABLE' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">Weekly Class Routine</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2">
              <span className="font-bold text-sky-600 dark:text-sky-400">Monday • 09:00 AM - 11:00 AM</span>
              <p className="font-bold text-slate-900 dark:text-white">CSE-301: Data Structures Lecture</p>
              <p className="text-slate-400">Hall 102 • Dr. Sarah Jenkins</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2">
              <span className="font-bold text-sky-600 dark:text-sky-400">Wednesday • 01:00 PM - 03:00 PM</span>
              <p className="font-bold text-slate-900 dark:text-white">CSE-302: Web Engineering Lab</p>
              <p className="text-slate-400">CSE Lab 02 • Prof. Alan Turing</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 space-y-2">
              <span className="font-bold text-sky-600 dark:text-sky-400">Friday • 10:00 AM - 12:00 PM</span>
              <p className="font-bold text-slate-900 dark:text-white">CSE-303: Artificial Intelligence</p>
              <p className="text-slate-400">AI Robotics Center</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content 5: PYQ */}
      {activeTab === 'PYQ' && (
        <div className="space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">Past Year Questions (PYQ) Bank</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pyqList.map((q, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-sky-600 uppercase">{q.subject}</span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{q.title}</h3>
                </div>
                <button onClick={() => alert(`Downloading PYQ: ${q.title}`)} className="p-2.5 rounded-xl bg-sky-600 text-white shrink-0">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 6: MATERIALS */}
      {activeTab === 'MATERIALS' && (
        <div className="space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">Downloadable Course Notes & Lab Manuals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {materials.map((m, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase">{m.type}</span>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{m.title}</h3>
                  <p className="text-[10px] text-slate-400">{m.size}</p>
                </div>
                <button onClick={() => alert(`Downloading: ${m.title}`)} className="p-2.5 rounded-xl bg-sky-600 text-white shrink-0">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Content 7: FEES */}
      {activeTab === 'FEES' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white text-base">Student Tuition & Fee Receipts</h2>
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Spring 2026 Tuition Fee</p>
                <p className="text-slate-400">Paid on March 10, 2026 • Receipt #RCP-901</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 font-bold">$2,250 PAID</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Lab & Computer Facility Charge</p>
                <p className="text-slate-400">Due May 1, 2026</p>
              </div>
              <button onClick={() => alert('Online fee payment initiated.')} className="px-4 py-2 rounded-xl bg-sky-600 text-white font-bold">$350 PAY NOW</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
