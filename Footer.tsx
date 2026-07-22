import React from 'react';
import { Heart, Database, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';

export const Footer: React.FC = () => {
  const { isSupabaseConnected } = useApp();

  return (
    <footer className="mt-16 w-full py-8 border-t border-slate-200/60 dark:border-slate-800/80 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <div className="flex items-center gap-2">
            <SibakLogo size="sm" />
            <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
              سیبک • گروه علمی و پژوهشی
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
            <Database className="w-3.5 h-3.5" />
            <span>{isSupabaseConnected ? 'پایگاه داده Supabase فعال است' : 'پایگاه داده Supabase'}</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5 flex-wrap">
          <span>طراحی شده با</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
          <span>و 🍎 برای پژوهشگران و دانش آموزان علاقه مند به علم</span>
        </p>
      </div>
    </footer>
  );
};
