'use client';

import { Download, FileText, Calendar, BookOpen, FileCheck } from 'lucide-react';

export default function DownloadsPage() {
  const downloads = [
    { title: 'B.Tech Computer Science Syllabus (2024-2028 Batch)', category: 'Syllabus', size: '2.4 MB', updated: '2026-01-15' },
    { title: 'Official Academic Calendar 2025-2026', category: 'Calendar', size: '1.1 MB', updated: '2026-01-10' },
    { title: 'Student Official Transcript & Migration Application Form', category: 'Form', size: '450 KB', updated: '2026-02-01' },
    { title: 'University General Information & Prospectus 2026', category: 'Prospectus', size: '8.5 MB', updated: '2026-03-01' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
          STUDENT RESOURCES & FORMS
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Downloads Center</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Download official academic syllabi, calendars, transcript request forms, and prospectus</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {downloads.map((d, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start justify-between space-x-4 hover:border-sky-500 transition">
            <div className="space-y-2">
              <span className="px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[10px] font-bold uppercase">
                {d.category}
              </span>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-snug">{d.title}</h3>
              <p className="text-[11px] text-slate-400">File Size: {d.size} • Updated: {d.updated}</p>
            </div>
            <button
              onClick={() => alert(`Downloading: ${d.title}`)}
              className="p-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white shrink-0 shadow"
              title="Download File"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
