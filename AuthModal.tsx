import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import { X, User, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { loginByName } = useApp();

  const [nameInput, setNameInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!nameInput.trim()) {
      setErrorMessage('لطفاً نام خود را وارد کنید.');
      return;
    }

    const result = loginByName(nameInput);
    if (result.success) {
      setNameInput('');
      onClose();
    } else {
      setErrorMessage(result.message || 'خطا در ورود به سامانه.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl border border-white/20 dark:border-slate-800 text-right overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6 flex flex-col items-center">
            <SibakLogo size="lg" className="mb-3" />
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              ورود به سامانه علمی و پژوهشی سیبک
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              شبکه هوشمند همکاری‌های پژوهشگران و دانش‌آموزان
            </p>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold text-center">
              {errorMessage}
            </div>
          )}

          {/* Form with single Name Input */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
                <User className="w-4 h-4 text-emerald-500" />
                <span>نام شما:</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={nameInput}
                  onChange={e => {
                    setNameInput(e.target.value);
                    setErrorMessage('');
                  }}
                  placeholder="نام و نام خانوادگی خود را وارد کنید..."
                  className="w-full pr-10 pl-4 py-3 rounded-2xl glass-input text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-medium"
                  autoFocus
                  required
                />
                <User className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-xs shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2 mt-2"
            >
              <span>تأیید و ورود</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </form>

          {/* Secret code hint note */}
          <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/80 text-[11px] text-slate-400 text-center space-y-1">
            <p>با وارد کردن نام خود به صورت خودکار وارد حساب کاربری می‌شوید.</p>
            <p className="text-[10px] text-slate-400/80 font-mono">
              (کد مخفی مدیر ارشد نیز در کادر نام قابل استفاده است)
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
