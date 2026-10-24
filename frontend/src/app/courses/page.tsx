'use client';

import { useState } from 'react';
import { BookOpen, Download, Search, CheckCircle, Clock, DollarSign, Award, ChevronRight } from 'lucide-react';

export default function CoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState('ALL');
  const [search, setSearch] = useState('');

  const courses = [
    {
      code: 'CS-BTECH',
      title: 'B.Tech in Computer Science & Engineering',
      level: 'Undergraduate',
      dept: 'Computer Science & Engineering',
      duration: '4 Years (8 Semesters)',
      fee: '$4,500 / Semester',
      credits: 160,
      eligibility: 'Minimum 60% aggregate in 10+2 with Mathematics & Physics.',
      desc: 'Comprehensive undergraduate program covering Data Structures, Web Engineering, Machine Learning, Cloud Systems, and Cyber Security.'
    },
    {
      code: 'DS-MTECH',
      title: 'M.Tech in Data Science & Artificial Intelligence',
      level: 'Graduate',
      dept: 'Computer Science & Engineering',
      duration: '2 Years (4 Semesters)',
      fee: '$5,200 / Semester',
      credits: 80,
      eligibility: 'B.Tech/B.E. in CS, EEE or IT with CGPA >= 3.0',
      desc: 'Advanced research master degree covering Deep Learning, Natural Language Processing, Large Language Models, and Distributed Computing.'
    },
    {
      code: 'EEE-BTECH',
      title: 'B.Tech in Electrical & Electronics Engineering',
      level: 'Undergraduate',
      dept: 'Electrical & Electronics',
      duration: '4 Years (8 Semesters)',
      fee: '$4,200 / Semester',
      credits: 156,
      eligibility: 'Minimum 60% aggregate in 10+2 Science Stream.',
      desc: 'Pioneering program focused on IoT, Microelectronics, Embedded Systems, Renewable Grids, and Industrial Automation.'
    },
    {
      code: 'BBA-GLOBAL',
      title: 'Bachelor of Business Administration (BBA)',
      level: 'Undergraduate',
      dept: 'School of Business Administration',
      duration: '3 Years (6 Semesters)',
      fee: '$3,800 / Semester',
      credits: 120,
      eligibility: 'High School Diploma (10+2) in any stream with English.',
      desc: 'Preparing corporate leaders with expertise in Global Marketing, Corporate Finance, Entrepreneurship, and Supply Chain Management.'
    }
  ];

  const filtered = courses.filter(c => {
    const matchesLevel = selectedLevel === 'ALL' || c.level === selectedLevel;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const handleDownloadSyllabus = (code: string) => {
    alert(`Downloading Official Syllabus PDF for ${code}...`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Academic Programs & Course Catalog</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Discover industry-aligned undergraduate and postgraduate degrees</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            {['ALL', 'Undergraduate', 'Graduate'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  selectedLevel === lvl
                    ? 'bg-sky-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((course) => (
          <div key={course.code} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 hover:border-sky-500 transition">
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300 text-xs font-bold">
                  {course.level} • {course.code}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">{course.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{course.dept}</p>
              </div>
              <span className="text-base font-extrabold text-sky-600 dark:text-sky-400">{course.fee}</span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{course.desc}</p>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
              <div>
                <span className="text-slate-400 font-medium">Duration:</span>
                <p className="font-bold text-slate-800 dark:text-slate-200">{course.duration}</p>
              </div>
              <div>
                <span className="text-slate-400 font-medium">Total Credits:</span>
                <p className="font-bold text-slate-800 dark:text-slate-200">{course.credits} Credits</p>
              </div>
            </div>

            <div className="text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300">Eligibility Requirement:</span>
              <p className="text-slate-500 dark:text-slate-400">{course.eligibility}</p>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => handleDownloadSyllabus(course.code)}
                className="flex items-center space-x-2 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                <Download className="w-4 h-4" />
                <span>Download Syllabus PDF</span>
              </button>
              <a href="/admissions" className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold">
                Apply for Course
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
