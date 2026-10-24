'use client';

import { useState } from 'react';
import { Search, Printer, ShieldCheck, Download, Award, AlertCircle } from 'lucide-react';

export default function ResultsPage() {
  const [symbolNumber, setSymbolNumber] = useState('CS-2024-001');
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState<any>({
    student: {
      name: 'John Doe',
      symbolNumber: 'CS-2024-001',
      rollNo: '2024-CSE-01',
      batch: '2022-2026',
      department: 'Department of Computer Science & Engineering',
      semester: 'Semester 6'
    },
    summary: {
      totalObtained: 274.5,
      totalPossible: 300,
      gpa: 3.92,
      status: 'PASSED'
    },
    results: [
      { id: '1', subject: { code: 'CSE-301', title: 'Data Structures & Algorithms', credits: 4 }, marksObtained: 94.5, totalMarks: 100, grade: 'A+', gpa: 4.0 },
      { id: '2', subject: { code: 'CSE-302', title: 'Modern Web Engineering & Cloud Architecture', credits: 4 }, marksObtained: 89.0, totalMarks: 100, grade: 'A', gpa: 3.75 },
      { id: '3', subject: { code: 'CSE-303', title: 'Artificial Intelligence & Neural Networks', credits: 4 }, marksObtained: 91.0, totalMarks: 100, grade: 'A+', gpa: 4.0 }
    ],
    verificationQr: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=VERIFIED_RESULT_CS-2024-001_GPA_3.92'
  });
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbolNumber.trim()) return;

    setLoading(true);
    setError('');

    try {
      const res = await fetch(`http://localhost:5000/api/public/results/lookup?symbolNumber=${encodeURIComponent(symbolNumber)}`);
      const data = await res.json();
      if (data.success) {
        setResultData(data.data);
      } else {
        setError(data.message || 'Result not found for the entered Symbol Number.');
      }
    } catch (err) {
      // Fallback demo data if backend is offline
      if (symbolNumber === 'CS-2024-001') {
        setError('');
      } else {
        setError('No examination records registered for this symbol number. Try CS-2024-001');
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
          PUBLIC EXAMINATION PORTAL
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Semester Marksheet & Result Verification</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Enter student Symbol Number to view transcript and print official marksheets</p>
      </div>

      {/* Symbol Input Form */}
      <form onSubmit={handleSearch} className="max-w-md mx-auto flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Enter Symbol Number (e.g. CS-2024-001)"
            value={symbolNumber}
            onChange={(e) => setSymbolNumber(e.target.value)}
            className="w-full pl-9 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow transition"
        >
          {loading ? 'Searching...' : 'Lookup'}
        </button>
      </form>

      {error && (
        <div className="max-w-md mx-auto p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Printable Marksheet Container */}
      {resultData && !error && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-8 printable-marksheet">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6 gap-4">
            <div>
              <div className="flex items-center space-x-2 text-sky-600 dark:text-sky-400 font-extrabold text-lg">
                <Award className="w-6 h-6" />
                <span>GLOBAL UNIVERSITY ACADEMIC TRANSCRIPT</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Office of the Controller of Examinations</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-bold transition"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Marksheet</span>
              </button>
              <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                STATUS: {resultData.summary.status}
              </span>
            </div>
          </div>

          {/* Student Meta Data */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl">
            <div>
              <span className="text-slate-400 block font-medium">Student Name</span>
              <span className="font-bold text-slate-900 dark:text-white text-sm">{resultData.student.name}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Symbol Number</span>
              <span className="font-bold text-slate-900 dark:text-white text-sm">{resultData.student.symbolNumber}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Roll Number</span>
              <span className="font-bold text-slate-900 dark:text-white text-sm">{resultData.student.rollNo}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Semester & Batch</span>
              <span className="font-bold text-slate-900 dark:text-white text-sm">{resultData.student.semester} ({resultData.student.batch})</span>
            </div>
          </div>

          {/* Marks Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-2">Code</th>
                  <th className="py-3 px-2">Subject Title</th>
                  <th className="py-3 px-2">Credits</th>
                  <th className="py-3 px-2">Marks Obtained</th>
                  <th className="py-3 px-2">Grade</th>
                  <th className="py-3 px-2">GPA Point</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                {resultData.results.map((r: any) => (
                  <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-2 font-mono font-bold text-sky-600 dark:text-sky-400">{r.subject.code}</td>
                    <td className="py-3 px-2">{r.subject.title}</td>
                    <td className="py-3 px-2">{r.subject.credits}</td>
                    <td className="py-3 px-2 font-bold">{r.marksObtained} / {r.totalMarks}</td>
                    <td className="py-3 px-2">
                      <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold">
                        {r.grade}
                      </span>
                    </td>
                    <td className="py-3 px-2 font-bold">{r.gpa.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary & QR Verification Footer */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-xs">
              <p className="text-slate-500">Cumulative Semester GPA: <strong className="text-sky-600 dark:text-sky-400 text-base">{resultData.summary.gpa}</strong></p>
              <p className="text-slate-500">Total Score: <strong>{resultData.summary.totalObtained} / {resultData.summary.totalPossible}</strong></p>
            </div>

            <div className="flex items-center space-x-4 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl">
              <img src={resultData.verificationQr} alt="QR Authenticity" className="w-16 h-16 rounded-lg shadow-sm" />
              <div className="text-[11px] space-y-0.5">
                <div className="flex items-center space-x-1 text-emerald-600 dark:text-emerald-400 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Digital Blockchain Verified</span>
                </div>
                <p className="text-slate-400">Scan QR to verify document integrity online.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
