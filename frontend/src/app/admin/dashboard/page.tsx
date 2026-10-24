'use client';

import { useState } from 'react';
import { ShieldCheck, Users, BookOpen, Building, Award, Database, Bell, DollarSign, CheckCircle2, Download } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'METRICS' | 'STUDENTS' | 'TEACHERS' | 'ADMISSIONS' | 'AUDIT'>('METRICS');
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeMsg, setNoticeMsg] = useState('');

  const metrics = {
    totalStudents: 1250,
    totalTeachers: 85,
    totalCourses: 25,
    totalDepartments: 4,
    revenue: '$452,500',
    pendingAdmissions: 12
  };

  const students = [
    { name: 'John Doe', rollNo: '2024-CSE-01', symbol: 'CS-2024-001', dept: 'CSE', cgpa: 3.85 },
    { name: 'Jane Smith', rollNo: '2024-CSE-02', symbol: 'CS-2024-002', dept: 'CSE', cgpa: 3.92 }
  ];

  const teachers = [
    { name: 'Dr. Sarah Jenkins', empId: 'EMP-CSE-101', dept: 'CSE', desig: 'Senior Professor & HOD' },
    { name: 'Prof. Alan Turing', empId: 'EMP-CSE-102', dept: 'CSE', desig: 'Research Chair' }
  ];

  const handleCreateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Notice Published System-Wide: ${noticeTitle}`);
    setNoticeTitle('');
  };

  const handleBackupDB = () => {
    alert('System Database Backup generated & downloaded: ums_db_backup_2026_08_03.json');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Top Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold">University Admin Control Center</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold">
              SUPER ADMIN
            </span>
          </div>
          <p className="text-xs text-slate-300">System Governance, User Authorization & Audit Logs</p>
        </div>

        <button
          onClick={handleBackupDB}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow"
        >
          <Database className="w-4 h-4" />
          <span>Export Database Backup</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2 text-xs font-bold">
        {[
          { id: 'METRICS', label: 'System Analytics' },
          { id: 'STUDENTS', label: 'Manage Students' },
          { id: 'TEACHERS', label: 'Manage Faculty' },
          { id: 'ADMISSIONS', label: 'Admission Applications' },
          { id: 'AUDIT', label: 'Audit Logs' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl transition ${
              activeTab === tab.id
                ? 'bg-sky-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Analytics Overview */}
      {activeTab === 'METRICS' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-medium">Total Enrolled Scholars</span>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{metrics.totalStudents}</h3>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-medium">Active Faculty Members</span>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{metrics.totalTeachers}</h3>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-medium">Pending Admissions</span>
              <h3 className="text-2xl font-extrabold text-amber-500">{metrics.pendingAdmissions}</h3>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-xs text-slate-400 font-medium">Total Revenue Paid</span>
              <h3 className="text-2xl font-extrabold text-emerald-500">{metrics.revenue}</h3>
            </div>
          </div>

          {/* Broadcast System Notice */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 max-w-xl">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Broadcast System-Wide Notice</h3>
            <form onSubmit={handleCreateNotice} className="space-y-3 text-xs">
              <input
                type="text"
                required
                placeholder="Notice Title"
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-bold">
                Publish Circular
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Students Table */}
      {activeTab === 'STUDENTS' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">All Registered Students</h3>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase">
                <th className="py-2">Roll No</th>
                <th className="py-2">Symbol No</th>
                <th className="py-2">Name</th>
                <th className="py-2">Department</th>
                <th className="py-2">CGPA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {students.map((s, idx) => (
                <tr key={idx}>
                  <td className="py-3 font-mono text-sky-600">{s.rollNo}</td>
                  <td className="py-3 font-mono">{s.symbol}</td>
                  <td className="py-3 font-bold text-slate-900 dark:text-white">{s.name}</td>
                  <td className="py-3">{s.dept}</td>
                  <td className="py-3 font-bold text-emerald-500">{s.cgpa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Faculty Table */}
      {activeTab === 'TEACHERS' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">University Faculty Members</h3>
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase">
                <th className="py-2">Employee ID</th>
                <th className="py-2">Name</th>
                <th className="py-2">Designation</th>
                <th className="py-2">Department</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {teachers.map((t, idx) => (
                <tr key={idx}>
                  <td className="py-3 font-mono text-sky-600">{t.empId}</td>
                  <td className="py-3 font-bold text-slate-900 dark:text-white">{t.name}</td>
                  <td className="py-3">{t.desig}</td>
                  <td className="py-3">{t.dept}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Audit Logs */}
      {activeTab === 'AUDIT' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Security Audit Logs</h3>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
            <span className="font-mono text-sky-500">USER_LOGIN • admin@university.edu</span>
            <span className="text-slate-400">2026-08-03 20:34:00</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
            <span className="font-mono text-sky-500">RESULT_PUBLISHED • CS-2024-001 GPA 3.92</span>
            <span className="text-slate-400">2026-08-03 19:12:00</span>
          </div>
        </div>
      )}
    </div>
  );
}
