import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import { ShieldCheck, Lock, KeyRound, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface SecretAdminLoginProps {
  onSuccess: () => void;
  onBackToApp: () => void;
}

export const SecretAdminLogin: React.FC<SecretAdminLoginProps> = ({ onSuccess, onBackToApp }) => {
  const { loginByName } = useApp();
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPasscode = passcode.trim();

    if (cleanPasscode === 'admin_sibak/12') {
      setErrorMsg('');
      setIsSuccess(true);
      loginByName('admin_sibak/12');

      setTimeout(() => {
        onSuccess();
      }, 800);
    } else {
      setErrorMsg('کد ورود وارد شده صحیح نمی‌باشد. لطفاً مجدداً بررسی کنید.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl glass-panel p-8 shadow-2xl border border-purple-500/30 text-right space-y-6 relative overflow-hidden"
      >
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Icon */}
        <div className="flex items-center justify-between">
          <SibakLogo size="md" />

          <button
            onClick={onBackToApp}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <span>بازگشت به سایت</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-400 text-xs font-black">
            <Lock className="w-3.5 h-3.5" />
            <span>ورود مدیر ارشد</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            ورود اختصاصی مدیر ارشد سیبک
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            جهت دسترسی به پنل مدیریت ارشد، کد عبور اختصاصی سیستم را وارد نمایید.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5 text-purple-500" />
              <span>کد ورود مدیر ارشد:</span>
            </label>
            <input
              type="text"
              value={passcode}
              onChange={e => {
                setPasscode(e.target.value);
                setErrorMsg('');
              }}
              placeholder="کد عبور مدیر ارشد..."
              className="w-full dir-ltr text-center font-mono font-bold tracking-wider py-3 px-4 rounded-2xl glass-input text-sm text-slate-900 dark:text-white border border-purple-500/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              autoFocus
            />
          </div>

          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>احراز هویت موفق! در حال انتقال به داشبورد مدیر ارشد...</span>
            </motion.div>
          )}

          <button
            type="submit"
            disabled={isSuccess}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-black text-xs shadow-xl shadow-purple-600/25 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>تأیید و ورود به پنل مدیر ارشد</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
};
