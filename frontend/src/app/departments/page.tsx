import { Building, Users, BookOpen, Cpu, ShieldCheck } from 'lucide-react';

export default function DepartmentsPage() {
  const depts = [
    {
      code: 'CSE',
      name: 'Department of Computer Science & Engineering',
      building: 'Alan Turing Science Block',
      desc: 'Pioneering innovation in artificial intelligence, software systems, cyber security, and cloud infrastructure.',
      labs: ['AI & Deep Learning Robotics Lab', 'Cloud Computing & Cyber Security Center'],
      teachersCount: 42,
      coursesCount: 8
    },
    {
      code: 'EEE',
      name: 'Department of Electrical & Electronics',
      building: 'Nikola Tesla Building',
      desc: 'Advanced research in robotics, microelectronics, power grids, and embedded IoT systems.',
      labs: ['VLSI & Microelectronics Cleanroom', 'Smart Power Grids Lab'],
      teachersCount: 28,
      coursesCount: 6
    },
    {
      code: 'BBA',
      name: 'School of Business Administration',
      building: 'Leadership Hall',
      desc: 'Fostering global corporate leaders, entrepreneurial mindsets, and financial strategists.',
      labs: ['Financial Bloomberg Trading Terminal', 'Corporate Innovation Lab'],
      teachersCount: 35,
      coursesCount: 5
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Academic Departments & Research Centers</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Discover specialized faculties, laboratories, and departmental leadership</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {depts.map((d) => (
          <div key={d.code} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="px-2.5 py-1 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-extrabold text-xs">
                {d.code}
              </span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-snug">{d.name}</h3>
              <p className="text-xs text-slate-400 flex items-center">
                <Building className="w-3.5 h-3.5 mr-1" /> {d.building}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{d.desc}</p>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2 text-xs">
              <h4 className="font-bold text-slate-700 dark:text-slate-300">Department Laboratories:</h4>
              <ul className="space-y-1 text-slate-500 dark:text-slate-400">
                {d.labs.map((lab, i) => (
                  <li key={i} className="flex items-center space-x-1.5">
                    <Cpu className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                    <span>{lab}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
