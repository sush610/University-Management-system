'use client';

import { useState } from 'react';
import { Bell, Search, Filter, Calendar, FileText, Download, Pin } from 'lucide-react';

export default function NoticesPage() {
  const [category, setCategory] = useState('ALL');
  const [search, setSearch] = useState('');

  const notices = [
    {
      id: '1',
      title: 'Publishing of End-Semester Examination Routine 2026',
      content: 'The official timetable for B.Tech CSE, EEE, and BBA end-semester theory and laboratory examinations has been released.',
      category: 'Exam',
      targetRole: 'ALL',
      isPinned: true,
      publishedAt: '2026-04-01',
      fileUrl: '/docs/exam_routine_2026.pdf'
    },
    {
      id: '2',
      title: 'Annual International Tech Symposium & Hackathon Registration',
      content: 'Register your 4-member team for the 36-hour hackathon with cash rewards up to $10,000. Sponsored by leading tech firms.',
      category: 'Event',
      targetRole: 'STUDENT',
      isPinned: true,
      publishedAt: '2026-04-05',
      fileUrl: '/docs/hackathon_brochure.pdf'
    },
    {
      id: '3',
      title: 'Faculty Research Grant Applications Open Q2',
      content: 'Faculty members are invited to submit proposals for high-performance cloud hardware and lab equipment grants.',
      category: 'Academic',
      targetRole: 'TEACHER',
      isPinned: false,
      publishedAt: '2026-04-10',
      fileUrl: null
    }
  ];

  const filtered = notices.filter(n => {
    const matchesCat = category === 'ALL' || n.category === category;
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Official University Notices & Circulars</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Stay updated with academic schedules, exam routines, and campus announcements</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            {['ALL', 'Academic', 'Exam', 'Event'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  category === cat ? 'bg-sky-600 text-white shadow' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search notice..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((n) => (
          <div key={n.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <span className="px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  {n.category}
                </span>
                {n.isPinned && (
                  <span className="inline-flex items-center text-xs font-bold text-sky-600 dark:text-sky-400">
                    <Pin className="w-3.5 h-3.5 mr-1 fill-current" /> Pinned Circular
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-400 flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1" /> {n.publishedAt}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{n.title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{n.content}</p>

            {n.fileUrl && (
              <div className="pt-2">
                <a
                  href={n.fileUrl}
                  download
                  onClick={(e) => { e.preventDefault(); alert(`Downloading PDF: ${n.title}`); }}
                  className="inline-flex items-center space-x-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Associated PDF Document</span>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
