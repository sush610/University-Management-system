import Link from 'next/link';
import { GraduationCap, Mail, Phone, MapPin, Globe, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">GLOBAL UMS</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering global minds through world-class higher education, cutting-edge AI research labs, and digital campus governance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-sky-400 transition">About University</Link></li>
              <li><Link href="/courses" className="hover:text-sky-400 transition">Academic Programs</Link></li>
              <li><Link href="/admissions" className="hover:text-sky-400 transition">Online Admission</Link></li>
              <li><Link href="/notices" className="hover:text-sky-400 transition">Official Notices</Link></li>
              <li><Link href="/downloads" className="hover:text-sky-400 transition">Downloads & Prospectus</Link></li>
            </ul>
          </div>

          {/* Portals & Governance */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Campus Portals</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-sky-400 transition">Student Login</Link></li>
              <li><Link href="/login" className="hover:text-sky-400 transition">Faculty Dashboard</Link></li>
              <li><Link href="/login" className="hover:text-sky-400 transition">Admin Portal</Link></li>
              <li><Link href="/results" className="hover:text-sky-400 transition">Public Result Marksheets</Link></li>
              <li><Link href="/verify" className="hover:text-sky-400 transition">QR Certificate Verifier</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact Campus</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>42 Innovation Parkway, Tech Campus Block A</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+1 (555) 019-2831</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>info@university.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Global University Management System. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security Audit</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
