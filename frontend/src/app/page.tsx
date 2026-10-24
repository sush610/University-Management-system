'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap, BookOpen, Award, Users, ShieldCheck, ArrowRight,
  Sparkles, Bell, Calendar, ChevronRight, CheckCircle2, Star, Download
} from 'lucide-react';

export default function HomePage() {
  const [notices] = useState([
    { id: 1, title: 'Publishing of End-Semester Examination Routine 2026', category: 'Exam', date: '2026-04-01' },
    { id: 2, title: 'Annual International Tech Symposium & Hackathon Registration', category: 'Event', date: '2026-04-05' },
    { id: 3, title: 'Fall 2026 Merit-Based Scholarship Applications Open', category: 'Academic', date: '2026-04-10' }
  ]);

  const [stats] = useState([
    { label: 'Accredited Degree Programs', val: '25+', icon: BookOpen },
    { label: 'Enrolled Global Students', val: '12,500+', icon: Users },
    { label: 'PhD Faculty Members', val: '450+', icon: Award },
    { label: 'Campus Placement Rate', val: '96.4%', icon: ShieldCheck }
  ]);

  const [courses] = useState([
    { code: 'CS-BTECH', title: 'B.Tech in Computer Science & Engineering', level: 'Undergraduate', duration: '4 Years', fee: '$4,500 / sem' },
    { code: 'DS-MTECH', title: 'M.Tech in Data Science & Artificial Intelligence', level: 'Graduate', duration: '2 Years', fee: '$5,200 / sem' },
    { code: 'BBA-GLOBAL', title: 'Bachelor of Business Administration', level: 'Undergraduate', duration: '3 Years', fee: '$3,800 / sem' }
  ]);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-sky-950 to-slate-950 text-white pt-20 pb-24">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                <span>Admissions Open for Academic Session 2026-2027</span>
              </div>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                Shaping Global Leaders Through <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-300">Innovation & Excellence</span>
              </h1>
              <p className="text-slate-300 text-lg max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                Welcome to Global University Management System. Experience state-of-the-art academic governance, advanced research laboratories, and seamless digital student portals.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
                <Link
                  href="/admissions"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm shadow-lg shadow-sky-500/25 transition transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/results"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition flex items-center justify-center space-x-2"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Lookup Exam Results</span>
                </Link>
              </div>
            </div>

            {/* Floating Hero Card Showcase */}
            <div className="relative">
              <div className="glass-card p-6 rounded-3xl shadow-2xl border border-white/10 space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">Notice Bulletin Ticker</h4>
                      <p className="text-xs text-slate-400">Real-time University Updates</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">LIVE</span>
                </div>

                <div className="space-y-3">
                  {notices.map((n) => (
                    <div key={n.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between hover:border-sky-500/50 transition">
                      <div className="flex items-center space-x-3">
                        <Bell className="w-4 h-4 text-sky-400 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-white line-clamp-1">{n.title}</p>
                          <p className="text-[10px] text-slate-400">{n.category} • {n.date}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
                  <span>Symbol Number Result Verification Enabled</span>
                  <Link href="/notices" className="text-sky-400 font-semibold hover:underline">View All Notices →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Counter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center space-y-2 hover:shadow-md transition">
                <div className="w-12 h-12 mx-auto rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-2">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white">{s.val}</h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-sky-900/10 to-indigo-900/10 border border-sky-200 dark:border-sky-800/40 space-y-4">
            <span className="px-3 py-1 rounded-full bg-sky-600 text-white text-xs font-bold uppercase tracking-wider">OUR MISSION</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Fostering Academic Integrity & Scientific Breakthroughs</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To deliver world-class higher education integrated with hands-on research labs, ethical leadership, and transparent digital administration for students across all disciplines.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-900/10 to-purple-900/10 border border-indigo-200 dark:border-indigo-800/40 space-y-4">
            <span className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider">OUR VISION</span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Empowering Future Generations of Global Engineers & Leaders</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              To be recognized globally as a center of technological excellence, interdisciplinary research, and digital campus innovation by 2030.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Courses Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Featured Academic Programs</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Explore top-tier undergraduate and postgraduate degree courses</p>
          </div>
          <Link href="/courses" className="text-sky-600 dark:text-sky-400 font-semibold text-sm hover:underline mt-4 md:mt-0">
            Browse All 25+ Programs →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((c) => (
            <div key={c.code} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="px-2.5 py-1 rounded-md bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300 text-xs font-bold">
                  {c.level}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">{c.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Duration: {c.duration}</p>
              </div>
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center justify-between">
                <span className="text-sm font-extrabold text-sky-600 dark:text-sky-400">{c.fee}</span>
                <Link href="/courses" className="text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-sky-600 flex items-center">
                  Details <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">STUDENT VOICES</span>
            <h2 className="text-3xl font-extrabold">What Our Scholars Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700 space-y-4">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-slate-300 italic leading-relaxed">
                "The digital Student Portal makes checking attendance, downloading marksheet PDFs, and submitting assignments seamless! The research labs are world-class."
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-sky-600 flex items-center justify-center font-bold text-xs">JD</div>
                <div>
                  <h4 className="font-bold text-sm text-white">John Doe</h4>
                  <p className="text-xs text-slate-400">B.Tech Computer Science, Batch 2026</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700 space-y-4">
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm text-slate-300 italic leading-relaxed">
                "The QR Digital ID Card and Instant Certificate Verification system saved us so much time during recruitment. Faculty mentorship is top-notch."
              </p>
              <div className="flex items-center space-x-3 pt-2">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs">JS</div>
                <div>
                  <h4 className="font-bold text-sm text-white">Jane Smith</h4>
                  <p className="text-xs text-slate-400">M.Tech Data Science & AI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Ready to Begin Your Academic Journey?</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm">
          Submit your online admission inquiry today or contact our academic counselors.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/admissions" className="px-8 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md">
            Apply Online Now
          </Link>
          <Link href="/enquiry" className="px-8 py-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm hover:bg-slate-300 dark:hover:bg-slate-700">
            Submit Inquiry Form
          </Link>
        </div>
      </section>
    </div>
  );
}
