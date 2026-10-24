import { Award, BookOpen, ShieldCheck, Users, Building, ChevronRight } from 'lucide-react';

export default function AboutPage() {
  const leadership = [
    { name: 'Dr. Arthur Pendelton', title: 'Chancellor & President', qual: 'Ph.D. Oxford University' },
    { name: 'Dr. Sarah Jenkins', title: 'Dean of Academic Affairs', qual: 'Ph.D. MIT Computer Science' },
    { name: 'Prof. Alan Turing', title: 'Head of Research Labs', qual: 'Ph.D. Cambridge Mathematics' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
          ESTABLISHED 1985
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          About Global University Management System
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
          Four decades of educational excellence, scientific groundbreaking discoveries, and digital campus infrastructure empowering students worldwide.
        </p>
      </div>

      {/* History & Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Our Heritage & Evolution</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Founded in 1985, Global University started with a single department of basic sciences. Today, it spans 42 acres with state-of-the-art AI labs, robotics centers, microelectronics cleanrooms, and over 12,500 active scholars.
          </p>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              <span>Grade A++ National Accreditation & International Standards</span>
            </li>
            <li className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              <span>Top 50 Ranking in Computer Science & Artificial Intelligence</span>
            </li>
            <li className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              <span>100% Digital Transparent Governance & Paperless Examination</span>
            </li>
          </ul>
        </div>

        <div className="p-8 rounded-3xl bg-slate-900 text-white space-y-6">
          <h3 className="text-xl font-bold text-sky-400">Core Objectives</h3>
          <div className="space-y-4 text-sm">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</div>
              <p><strong className="text-white">World-Class Curriculum:</strong> Continuously updated course modules aligned with industrial AI & software standards.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</div>
              <p><strong className="text-white">Interdisciplinary Research:</strong> Fostering joint projects between Engineering, Business, and Physical Sciences.</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-300 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">3</div>
              <p><strong className="text-white">Global Student Mobility:</strong> Exchange partnerships with over 50 universities worldwide.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Showcase */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">University Leadership</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Guided by visionary scholars and academic pioneers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadership.map((l, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3 shadow-sm hover:shadow-md transition">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                {l.name[3]}
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">{l.name}</h3>
              <p className="text-xs font-semibold text-sky-600 dark:text-sky-400">{l.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{l.qual}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
