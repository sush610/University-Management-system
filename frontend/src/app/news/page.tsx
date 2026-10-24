import { Calendar, Award, Sparkles } from 'lucide-react';

export default function NewsPage() {
  const news = [
    { title: 'Global University Ranked #1 in State Artificial Intelligence Infrastructure', date: '2026-03-28', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600', summary: 'The Department of Computer Science has been awarded top honors for its high-performance supercomputing cluster.' },
    { title: 'Annual Cultural Convocation & Music Festival Announced', date: '2026-04-02', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600', summary: 'Celebrating academic excellence and international student diversity with performances across 3 days.' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Campus News, Achievements & Events</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Discover recent milestones, guest lectures, and campus life</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {news.map((item, idx) => (
          <div key={idx} className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition">
            <img src={item.image} alt={item.title} className="w-full h-52 object-cover" />
            <div className="p-6 space-y-3">
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1" /> {item.date}
              </span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white leading-snug">{item.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
