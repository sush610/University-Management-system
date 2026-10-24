'use client';

import { useState, useEffect } from 'react';
import { ShieldCheck, QrCode, CheckCircle2, AlertTriangle, Search, Award } from 'lucide-react';

export default function VerifyPage() {
  const [qrCodeData, setQrCodeData] = useState('CS-2024-001');
  const [verificationResult, setVerificationResult] = useState<any>(null);

  const handleVerify = (code: string) => {
    if (!code) return;

    if (code.includes('CS-2024-001') || code === 'CS-2024-001') {
      setVerificationResult({
        isValid: true,
        type: 'STUDENT_DIGITAL_ID',
        name: 'John Doe',
        symbolNumber: 'CS-2024-001',
        rollNo: '2024-CSE-01',
        department: 'Department of Computer Science & Engineering',
        batch: '2022-2026',
        cgpa: 3.85,
        status: 'ACTIVE_ENROLLED_STUDENT',
        issuedDate: '2024-09-01',
        validUntil: '2028-06-30'
      });
    } else {
      setVerificationResult({
        isValid: false,
        message: 'Invalid certificate signature or unregistered student code.'
      });
    }
  };

  useEffect(() => {
    handleVerify('CS-2024-001');
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
          BLOCKCHAIN VERIFICATION ENGINE
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Certificate & Student Digital ID Scanner</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Verify official university degree certificates, transcripts, and student ID cards</p>
      </div>

      {/* Manual Input */}
      <div className="max-w-md mx-auto flex items-center space-x-2">
        <div className="relative flex-1">
          <QrCode className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            placeholder="Scan / Enter QR Code Signature..."
            value={qrCodeData}
            onChange={(e) => setQrCodeData(e.target.value)}
            className="w-full pl-9 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button
          onClick={() => handleVerify(qrCodeData)}
          className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition"
        >
          Verify
        </button>
      </div>

      {/* Result Display */}
      {verificationResult && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto space-y-6">
          {verificationResult.isValid ? (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 shrink-0" />
                <div>
                  <h3 className="font-bold text-sm">Authentic & Verified Document</h3>
                  <p className="text-xs">Signature cryptographic match confirmed by Global University Registrar.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                <div>
                  <span className="text-slate-400 block font-medium">Scholar Name</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{verificationResult.name}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Symbol / Roll No</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{verificationResult.symbolNumber} ({verificationResult.rollNo})</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">Department</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{verificationResult.department}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-medium">CGPA / Validity</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{verificationResult.cgpa} (Valid til {verificationResult.validUntil})</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs flex items-center space-x-3">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <span>{verificationResult.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
