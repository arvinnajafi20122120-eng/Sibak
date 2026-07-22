import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import { Megaphone, AlertCircle, Calendar, Tag, UserCheck, Search, Sparkles, Radio } from 'lucide-react';
import { motion } from 'motion/react';

export const AnnouncementsView: React.FC = () => {
  const { announcements } = useApp();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = announcements.filter(a => {
    const matchesCat = categoryFilter === 'all' || a.category === categoryFilter;
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16 text-right">
      {/* Header Banner */}
      <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/20 dark:border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>پیام‌های همگانی و اطلاعیه‌های رسمی سیبک</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            پیام‌های همگانی و اطلاعیه‌ها
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed font-medium">
            پیام‌های ارسالی توسط مدیریت ارشد، فراخوان‌های پژوهشی، زمان‌بندی جشنواره‌ها و اعلانات مهم سامانه.
          </p>
        </div>
        <SibakLogo size="lg" className="shrink-0 relative z-10" />
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-100/60 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="جستجو در پیام‌های همگانی..."
            className="w-full pr-10 pl-4 py-2 rounded-xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          {['all', 'عمومی', 'شیمی پژوهان', 'فارسی‌یار', 'ریبیولوژی کبیر'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                categoryFilter === cat
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat === 'all' ? 'همه پیام‌ها' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="py-12 text-center rounded-3xl glass-panel text-slate-400 text-xs font-bold">
            پیام همگانی یا اطلاعیه‌ای یافت نشد.
          </div>
        ) : (
          filtered.map(ann => (
            <motion.div
              key={ann.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 rounded-3xl glass-card border transition-all ${
                ann.isImportant
                  ? 'border-amber-500/50 bg-amber-500/10 shadow-lg shadow-amber-500/5'
                  : 'border-white/20 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-400 text-[10px] font-extrabold flex items-center gap-1">
                    <Megaphone className="w-3 h-3" />
                    پیام همگانی
                  </span>

                  {ann.isImportant && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold flex items-center gap-1 animate-pulse">
                      <AlertCircle className="w-3 h-3" />
                      مهم و فوری
                    </span>
                  )}

                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {ann.category}
                  </span>
                </div>

                <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                  <Calendar className="w-3 h-3 text-slate-400" />
                  {ann.date}
                </span>
              </div>

              <h3 className="text-base font-black text-slate-900 dark:text-white mt-3">
                {ann.title}
              </h3>

              <p className="text-xs text-slate-700 dark:text-slate-200 mt-2 leading-relaxed font-medium">
                {ann.content}
              </p>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400 font-medium flex items-center justify-between">
                <span>فرستنده: {ann.author} (مدیریت ارشد)</span>
                <span className="text-[10px] text-emerald-500 font-bold">سامانه رسمی سیبک</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
