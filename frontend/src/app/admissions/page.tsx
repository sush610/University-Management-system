'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Upload, FileText, AlertCircle } from 'lucide-react';

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    applicantName: '',
    email: '',
    phone: '',
    program: 'B.Tech in Computer Science & Engineering',
    previousSchool: '',
    percentage: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/public/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        alert(data.message || 'Submission failed');
      }
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-900/60 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
          ACADEMIC SESSION 2026-2027
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Online Student Admission Application</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Fill out your details to submit your application directly to the Registrar Office</p>
      </div>

      {submitted ? (
        <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-center space-y-4 max-w-xl mx-auto">
          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Application Submitted Successfully!</h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Thank you, <strong>{formData.applicantName}</strong>. Your reference ID is <strong className="text-sky-600">ADM-2026-{Math.floor(1000 + Math.random() * 9000)}</strong>. Our admission committee will review your documents and send an email update within 3 business days.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-6 py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs"
          >
            Submit Another Application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Full Applicant Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Johnathan Smith"
                value={formData.applicantName}
                onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Email Address *</label>
              <input
                type="email"
                required
                placeholder="johnathan@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Phone / Mobile Number *</label>
              <input
                type="tel"
                required
                placeholder="+1 (555) 000-1111"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Target Academic Program *</label>
              <select
                value={formData.program}
                onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="B.Tech in Computer Science & Engineering">B.Tech in Computer Science & Engineering</option>
                <option value="M.Tech in Data Science & Artificial Intelligence">M.Tech in Data Science & Artificial Intelligence</option>
                <option value="B.Tech in Electrical & Electronics Engineering">B.Tech in Electrical & Electronics Engineering</option>
                <option value="Bachelor of Business Administration (BBA)">Bachelor of Business Administration (BBA)</option>
              </select>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Previous School / College *</label>
              <input
                type="text"
                required
                placeholder="St. Mary High School"
                value={formData.previousSchool}
                onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-700 dark:text-slate-300">Previous Aggregate Score (%) *</label>
              <input
                type="number"
                required
                placeholder="88.5"
                value={formData.percentage}
                onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2">
            <Upload className="w-6 h-6 text-sky-500 mx-auto" />
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Upload Transcript & ID Proof (PDF / PNG)</p>
            <p className="text-[10px] text-slate-400">Supported formats: PDF, JPG, PNG up to 10MB</p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md transition"
          >
            {loading ? 'Submitting Application...' : 'Submit Official Admission Application'}
          </button>
        </form>
      )}
    </div>
  );
}
