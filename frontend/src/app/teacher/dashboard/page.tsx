'use client';

import { useState } from 'react';
import { UserCheck, Award, Upload, FileText, Bell, CheckCircle2, Users } from 'lucide-react';

export default function TeacherDashboard() {
  const [activeAction, setActiveAction] = useState<'ATTENDANCE' | 'RESULTS' | 'ASSIGNMENT' | 'MATERIALS'>('ATTENDANCE');

  // Form states
  const [symbolNumber, setSymbolNumber] = useState('CS-2024-001');
  const [marks, setMarks] = useState('94.5');
  const [grade, setGrade] = useState('A+');
  const [gpa, setGpa] = useState('4.0');
  const [statusMsg, setStatusMsg] = useState('');

  const teacher = {
    name: 'Dr. Sarah Jenkins',
    employeeId: 'EMP-CSE-101',
    designation: 'Senior Professor & HOD',
    department: 'Department of Computer Science & Engineering'
  };

  const handleMarkResult = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(`Exam marks published for Symbol Number ${symbolNumber}! Grade: ${grade}, GPA: ${gpa}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Teacher Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold">{teacher.name}</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold">
              FACULTY PANEL
            </span>
          </div>
          <p className="text-xs text-slate-300">{teacher.designation} • {teacher.department}</p>
          <p className="text-[11px] text-slate-400 font-mono">Employee ID: {teacher.employeeId}</p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-800 px-4">
            <span className="text-[10px] text-slate-400 uppercase block">Total Students</span>
            <span className="text-lg font-bold text-sky-400">145</span>
          </div>
          <div className="p-3 rounded-2xl bg-slate-800 px-4">
            <span className="text-[10px] text-slate-400 uppercase block">Assigned Courses</span>
            <span className="text-lg font-bold text-emerald-400">3</span>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 text-xs font-bold">
        {[
          { id: 'ATTENDANCE', label: 'Record Attendance', icon: UserCheck },
          { id: 'RESULTS', label: 'Submit Exam Results', icon: Award },
          { id: 'ASSIGNMENT', label: 'Create Assignment', icon: FileText },
          { id: 'MATERIALS', label: 'Upload Notes & PYQs', icon: Upload }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveAction(tab.id as any); setStatusMsg(''); }}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition ${
                activeAction === tab.id
                  ? 'bg-sky-600 text-white shadow'
                  : 'text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {statusMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-700 dark:text-emerald-300 text-xs flex items-center space-x-2">
          <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Form Action Container */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 max-w-2xl">
        {activeAction === 'RESULTS' && (
          <form onSubmit={handleMarkResult} className="space-y-4 text-xs">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Publish Student Examination Results</h2>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Student Symbol Number *</label>
              <input
                type="text"
                required
                value={symbolNumber}
                onChange={(e) => setSymbolNumber(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Marks (out of 100)</label>
                <input
                  type="number"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Grade Letter</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="A+">A+</option>
                  <option value="A">A</option>
                  <option value="B+">B+</option>
                  <option value="B">B</option>
                  <option value="F">F</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">GPA Point</label>
                <input
                  type="number"
                  step="0.01"
                  value={gpa}
                  onChange={(e) => setGpa(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <button type="submit" className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow">
              Submit & Publish Result to Marksheet
            </button>
          </form>
        )}

        {activeAction === 'ATTENDANCE' && (
          <div className="space-y-4 text-xs">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Daily Class Attendance Registry</h2>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">John Doe (CS-2024-001)</p>
                <p className="text-slate-400">CSE-301 Data Structures & Algorithms</p>
              </div>
              <div className="flex space-x-2">
                <button onClick={() => setStatusMsg('Attendance marked: PRESENT for John Doe')} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">PRESENT</button>
                <button onClick={() => setStatusMsg('Attendance marked: ABSENT for John Doe')} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold">ABSENT</button>
              </div>
            </div>
          </div>
        )}

        {activeAction === 'ASSIGNMENT' && (
          <form onSubmit={(e) => { e.preventDefault(); setStatusMsg('New assignment uploaded!'); }} className="space-y-4 text-xs">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Post New Course Assignment</h2>
            <input type="text" placeholder="Assignment Title" className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none" required />
            <textarea placeholder="Description & Instructions..." className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none" rows={3}></textarea>
            <button type="submit" className="w-full py-3 rounded-xl bg-sky-600 text-white font-bold">Publish Assignment</button>
          </form>
        )}

        {activeAction === 'MATERIALS' && (
          <form onSubmit={(e) => { e.preventDefault(); setStatusMsg('Study Notes PDF uploaded!'); }} className="space-y-4 text-xs">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upload Notes / Slide / PYQ PDF</h2>
            <input type="text" placeholder="Material Title" className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none" required />
            <button type="submit" className="w-full py-3 rounded-xl bg-sky-600 text-white font-bold">Upload to Student Portal</button>
          </form>
        )}
      </div>
    </div>
  );
}
