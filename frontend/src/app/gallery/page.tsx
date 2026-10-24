import { Image, Video, Camera } from 'lucide-react';

export default function GalleryPage() {
  const items = [
    { title: 'State-of-the-Art AI & Deep Learning Lab', category: 'Lab', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600' },
    { title: 'Central University Library & Study Commons', category: 'Campus', url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600' },
    { title: 'Inter-University Basketball Tournament', category: 'Sports', url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Campus Photo & Media Gallery</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Explore research labs, libraries, sports events, and convocation ceremonies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <div key={idx} className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-2">
            <img src={item.url} alt={item.title} className="w-full h-48 object-cover hover:scale-105 transition duration-300" />
            <div className="p-4 space-y-1">
              <span className="text-[10px] font-bold uppercase text-sky-600 dark:text-sky-400">{item.category}</span>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
