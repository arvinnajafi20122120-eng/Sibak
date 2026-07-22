import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import {
  FileSpreadsheet,
  PlusCircle,
  ThumbsUp,
  Clock,
  CheckCircle2,
  XCircle,
  Filter,
  Search,
  Users,
  Award
} from 'lucide-react';
import { motion } from 'motion/react';

export const ProjectProposalsView: React.FC = () => {
  const { proposals, groups, toggleProposalLike, currentUser, isGroupApprovedForUser, setActiveTab } = useApp();

  const [selectedGroupFilter, setSelectedGroupFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProposals = proposals.filter(p => {
    const matchesGroup = selectedGroupFilter === 'all' || p.groupId === selectedGroupFilter;
    const matchesSearch =
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.userName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16 text-right">
      {/* Header Banner */}
      <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/20 dark:border-slate-800 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold">
            <FileSpreadsheet className="w-4 h-4" />
            <span>پروژه‌ها و ایده‌های پژوهشی دانش‌آموزی</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            بانک پیشنهاد پروژه‌های گروه‌های پژوهشی
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed font-medium">
            پس از تأیید درخواست همکاری توسط مدیر ارشد، می‌توانید برای گروه خود پیشنهاد پروژه ارسال نموده و پروژه‌های سایر پژوهشگران را نیز مشاهده فرمایید.
          </p>
        </div>
        <SibakLogo size="lg" className="shrink-0" />
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-100/60 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-700/50">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="جستجوی عنوان یا خلاصه پروژه..."
            className="w-full pr-10 pl-4 py-2 rounded-xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedGroupFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
              selectedGroupFilter === 'all'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            همه گروه‌ها
          </button>
          {groups.map(g => (
            <button
              key={g.id}
              onClick={() => setSelectedGroupFilter(g.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                selectedGroupFilter === g.id
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
              }`}
            >
              {g.name.split(' ')[0]} {g.name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Proposals List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProposals.length === 0 ? (
          <div className="col-span-2 py-16 text-center rounded-3xl glass-panel text-slate-400 space-y-2">
            <p className="text-xs font-bold">پروژه‌ای با این مشخصات یافت نشد.</p>
          </div>
        ) : (
          filteredProposals.map(prop => (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl glass-card border border-white/20 dark:border-slate-800 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {prop.groupName}
                  </span>
                  <span className="text-[10px] text-slate-400">{prop.submittedAt}</span>
                </div>

                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {prop.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {prop.summary}
                </p>

                {prop.objectives && (
                  <div className="p-3 rounded-2xl bg-slate-50/60 dark:bg-slate-900/40 text-[11px] text-slate-500 space-y-1">
                    <div className="font-bold text-slate-700 dark:text-slate-300">اهداف پروژه:</div>
                    <p className="whitespace-pre-line">{prop.objectives}</p>
                  </div>
                )}
              </div>

              {/* Status & Like Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-700 dark:text-slate-300">{prop.userName}</span>
                  <span className="text-[10px] text-slate-400">({prop.durationMonths} ماه)</span>
                </div>

                <div className="flex items-center gap-2">
                  {prop.status === 'approved' && (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                      تأیید شده
                    </span>
                  )}
                  {prop.status === 'pending' && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                      در انتظار بررسی
                    </span>
                  )}

                  <button
                    onClick={() => toggleProposalLike(prop.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/10 text-slate-700 dark:text-slate-300 hover:text-emerald-500 transition-colors font-bold text-xs"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{prop.likeCount || 0}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
