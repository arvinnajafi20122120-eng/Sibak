import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import {
  FlaskConical,
  BookOpen,
  Dna,
  Users,
  Send,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
  ChevronLeft,
  FileSpreadsheet,
  PlusCircle,
  Megaphone,
  Award,
  ArrowUpRight,
  ShieldAlert,
  Search,
  ThumbsUp,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResearchGroup, CollaborationRequest } from '../types';

interface CollaborationPageProps {
  onOpenAuth: () => void;
}

export const CollaborationPage: React.FC<CollaborationPageProps> = ({ onOpenAuth }) => {
  const {
    groups,
    requests,
    proposals,
    currentUser,
    submitCollaborationRequest,
    submitProjectProposal,
    isGroupApprovedForUser,
    announcements,
    setActiveTab,
    toggleProposalLike
  } = useApp();

  // State for collaboration request modal
  const [selectedGroupForApply, setSelectedGroupForApply] = useState<ResearchGroup | null>(null);
  const [applyPitch, setApplyPitch] = useState('');
  const [applyStatusMessage, setApplyStatusMessage] = useState<{ success: boolean; text: string } | null>(null);

  // State for proposal creation modal
  const [selectedGroupForProposal, setSelectedGroupForProposal] = useState<ResearchGroup | null>(null);
  const [proposalTitle, setProposalTitle] = useState('');
  const [proposalSummary, setProposalSummary] = useState('');
  const [proposalObjectives, setProposalObjectives] = useState('');
  const [proposalDuration, setProposalDuration] = useState<number>(3);
  const [proposalStatusMessage, setProposalStatusMessage] = useState<{ success: boolean; text: string } | null>(null);

  // Filter or details modal
  const [groupDetailModal, setGroupDetailModal] = useState<ResearchGroup | null>(null);

  // Helper icon renderer
  const renderGroupIcon = (iconName: string) => {
    switch (iconName) {
      case 'FlaskConical':
        return <FlaskConical className="w-6 h-6 text-cyan-500" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-amber-500" />;
      case 'Dna':
        return <Dna className="w-6 h-6 text-emerald-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-emerald-500" />;
    }
  };

  // User's own requests
  const myRequests = currentUser ? requests.filter(r => r.userId === currentUser.id) : [];

  // Submit collaboration request handler
  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGroupForApply) return;
    if (!applyPitch.trim()) {
      setApplyStatusMessage({ success: false, text: 'لطفاً متن توضیحی درخواست همکاری خود را بنویسید.' });
      return;
    }

    const res = submitCollaborationRequest(selectedGroupForApply.id, applyPitch);
    setApplyStatusMessage({ success: res.success, text: res.message });

    if (res.success) {
      setTimeout(() => {
        setSelectedGroupForApply(null);
        setApplyPitch('');
        setApplyStatusMessage(null);
      }, 1800);
    }
  };

  // Submit project proposal handler
  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGroupForProposal) return;
    if (!proposalTitle.trim() || !proposalSummary.trim()) {
      setProposalStatusMessage({ success: false, text: 'عنوان و خلاصه پروژه الزامی هستند.' });
      return;
    }

    const res = submitProjectProposal(
      selectedGroupForProposal.id,
      proposalTitle,
      proposalSummary,
      proposalObjectives,
      proposalDuration
    );

    setProposalStatusMessage({ success: res.success, text: res.message });

    if (res.success) {
      setTimeout(() => {
        setSelectedGroupForProposal(null);
        setProposalTitle('');
        setProposalSummary('');
        setProposalObjectives('');
        setProposalStatusMessage(null);
      }, 1800);
    }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-10 border border-white/30 dark:border-slate-800/80 shadow-2xl">
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-right">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>پلتفرم تخصصی علمی و پژوهشی «سیبک»</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              همکاری پژوهشی در گروه‌های تخصصی و پیشبرد پروژه‌های علمی
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              در سیبک می‌توانید عضو یکی از گروه‌های پژوهشی شوید، درخواست همکاری خود را برای بررسی مدیر ارشد ارسال نمایید و پس از تأیید، پیشنهاد پروژه‌های پژوهشی خود را ثبت و مدیریت کنید.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {!currentUser && (
                <button
                  onClick={onOpenAuth}
                  className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2"
                >
                  <span>شروع پژوهش و ثبت‌نام</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              <a
                href="#groups-section"
                className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors border border-slate-200/60 dark:border-slate-700/60"
              >
                مشاهده گروه‌های پژوهشی
              </a>
            </div>
          </div>

          <div className="shrink-0 flex items-center justify-center p-4 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-3xl border border-white/40 dark:border-slate-800 shadow-xl">
            <SibakLogo size="xl" showText />
          </div>
        </div>
      </section>

      {/* 3 Research Groups Cards Section */}
      <section id="groups-section" className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/80 pb-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-500" />
              <span>گروه‌های پژوهشی سه گانه سیبک</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              یکی از گروه‌های تخصصی زیر را انتخاب کرده و درخواست همکاری ارسال کنید
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.length === 0 ? (
            <div className="col-span-full py-12 text-center glass-panel rounded-3xl p-8 space-y-3 border border-white/20 dark:border-slate-800">
              <Users className="w-10 h-10 text-slate-400 mx-auto opacity-60" />
              <h3 className="text-sm font-bold text-slate-700 dark:text-slate-200">هنوز هیچ گروه پژوهشی ثبت نشده است</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                مدیر ارشد سامانه می‌تواند از بخش پنل مدیریت، گروه‌های پژوهشی جدید را تعریف و فعال نماید.
              </p>
            </div>
          ) : (
            groups.map((group, index) => {
            const isApproved = isGroupApprovedForUser(group.id);
            const userReq = myRequests.find(r => r.groupId === group.id);

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative rounded-3xl glass-card overflow-hidden border border-white/30 dark:border-slate-800/80 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Background ambient gradient glow */}
                <div className={`absolute top-0 inset-x-0 h-2 bg-gradient-to-r ${group.bgGradient}`} />

                <div className="p-6 space-y-4">
                  {/* Category & Icon */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-slate-700/50 group-hover:scale-110 transition-transform">
                      {renderGroupIcon(group.iconName)}
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                      {group.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white leading-snug group-hover:text-emerald-500 transition-colors">
                      {group.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-3 leading-relaxed font-medium">
                      {group.description}
                    </p>
                  </div>

                  {/* Lead Info & Stats */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/60 space-y-2">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-500" />
                      <span>راهنما: {group.leadName}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-400">
                      <span>اعضای فعال: {group.memberCount} نفر</span>
                      <span>پروژه‌های ثبت‌شده: {group.activeProjectsCount}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {group.tags.map(t => (
                      <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-4 bg-slate-50/50 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                  <button
                    onClick={() => setGroupDetailModal(group)}
                    className="flex-1 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
                  >
                    جزئیات گروه
                  </button>

                  {isApproved ? (
                    <button
                      onClick={() => setSelectedGroupForProposal(group)}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>پیشنهاد پروژه</span>
                    </button>
                  ) : userReq?.status === 'pending' ? (
                    <div className="flex-1 py-2 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-bold text-center border border-amber-500/20 flex items-center justify-center gap-1">
                      <Clock className="w-3.5 h-3.5 animate-spin" />
                      <span>در انتظار بررسی</span>
                    </div>
                  ) : userReq?.status === 'rejected' ? (
                    <button
                      onClick={() => {
                        if (!currentUser) onOpenAuth();
                        else setSelectedGroupForApply(group);
                      }}
                      className="flex-1 py-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 text-xs font-bold transition-colors text-center"
                    >
                      ارسال مجدد
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        if (!currentUser) onOpenAuth();
                        else setSelectedGroupForApply(group);
                      }}
                      className="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors shadow-md shadow-emerald-500/20 flex items-center justify-center gap-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>درخواست همکاری</span>
                    </button>
                  )}
                </div>
              </motion.div>
            );
          }))}
        </div>
      </section>

      {/* Collaboration Requests Status Section (User View) */}
      <section className="space-y-4 rounded-3xl glass-panel p-6 border border-white/20 dark:border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" />
            <span>وضعیت درخواست‌های همکاری شما</span>
          </h2>
          <span className="text-xs text-slate-500 font-semibold">
            {myRequests.length} درخواست ثبت‌شده
          </span>
        </div>

        {myRequests.length === 0 ? (
          <div className="py-8 text-center text-slate-400 space-y-2">
            <p className="text-xs font-medium">هنوز هیچ درخواست همکاری ارسال نکرده‌اید.</p>
            <p className="text-[11px] text-slate-500">
              یک گروه از لیست بالا انتخاب کرده و دکمه «درخواست همکاری» را فشار دهید.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {myRequests.map(req => (
              <div
                key={req.id}
                className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 text-right">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {req.groupName}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      (ارسال: {req.submittedAt})
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    <span className="font-bold">متن درخواست: </span>
                    {req.pitch}
                  </p>

                  {req.adminNote && (
                    <div className="mt-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">پاسخ مدیر ارشد: </span>
                      {req.adminNote}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {req.status === 'pending' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-extrabold">
                      <Clock className="w-3.5 h-3.5 animate-spin" />
                      در انتظار بررسی مدیر
                    </span>
                  )}
                  {req.status === 'approved' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-xs font-extrabold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      تأیید شده (بخش پروژه فعال است)
                    </span>
                  )}
                  {req.status === 'rejected' && (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 text-xs font-extrabold">
                      <XCircle className="w-3.5 h-3.5" />
                      رد شده
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Group Projects & Proposal Showcase */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-cyan-500" />
              <span>پیشنهاد پروژه‌های ثبت‌شده در گروه‌ها</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              پروژه‌های پژوهشی مطرح شده توسط کاربران و دانش‌آموزان
            </p>
          </div>

          <button
            onClick={() => setActiveTab('proposals')}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>مشاهده همه پروژه‌ها</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {proposals.map(prop => (
            <div
              key={prop.id}
              className="p-5 rounded-3xl glass-card border border-white/20 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  {prop.groupName}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {prop.submittedAt}
                </span>
              </div>

              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                {prop.title}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                {prop.summary}
              </p>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800">
                <span className="font-bold">ارسال‌کننده: {prop.userName}</span>
                <button
                  onClick={() => toggleProposalLike(prop.id)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/10 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{prop.likeCount || 0}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal: Apply Collaboration Pitch Form */}
      <AnimatePresence>
        {selectedGroupForApply && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl border border-white/20 dark:border-slate-800 text-right"
            >
              <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3 mb-4">
                <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Send className="w-5 h-5 text-emerald-500" />
                  <span>درخواست همکاری در {selectedGroupForApply.name}</span>
                </h3>
                <button
                  onClick={() => {
                    setSelectedGroupForApply(null);
                    setApplyStatusMessage(null);
                  }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              {applyStatusMessage && (
                <div
                  className={`p-3 rounded-2xl mb-4 text-xs font-bold text-center ${
                    applyStatusMessage.success
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {applyStatusMessage.text}
                </div>
              )}

              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    متن توضیحی و انگیزه همکاری (برای بررسی مدیر ارشد)
                  </label>
                  <textarea
                    rows={4}
                    value={applyPitch}
                    onChange={e => setApplyPitch(e.target.value)}
                    placeholder="در این قسمت از سوابق علمی، علاقه‌مندی‌ها و هدف خود برای عضویت و فعالیت در این گروه پژوهشی بنویسید..."
                    className="w-full p-3 rounded-2xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 leading-relaxed"
                    required
                  />
                </div>

                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-700 dark:text-amber-300">
                  ⚠️ درخواست شما پس از ثبت برای مدیر ارشد ارسال می‌شود. در صورت تأیید مدیر، امکان ارسال پیشنهاد پروژه برای شما فعال خواهد شد.
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>ارسال درخواست برای مدیر</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGroupForApply(null);
                      setApplyStatusMessage(null);
                    }}
                    className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold"
                  >
                    انصراف
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal: Project Proposal Form */}
      <AnimatePresence>
        {selectedGroupForProposal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl border border-white/20 dark:border-slate-800 text-right overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3 mb-4">
                <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-emerald-500" />
                  <span>ثبت پیشنهاد پروژه در {selectedGroupForProposal.name}</span>
                </h3>
                <button
                  onClick={() => {
                    setSelectedGroupForProposal(null);
                    setProposalStatusMessage(null);
                  }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              {proposalStatusMessage && (
                <div
                  className={`p-3 rounded-2xl mb-4 text-xs font-bold text-center ${
                    proposalStatusMessage.success
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {proposalStatusMessage.text}
                </div>
              )}

              <form onSubmit={handleProposalSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    عنوان پروژه پژوهشی
                  </label>
                  <input
                    type="text"
                    value={proposalTitle}
                    onChange={e => setProposalTitle(e.target.value)}
                    placeholder="مثلاً: سنتز فوتوکاتالیستی نانوذرات روی..."
                    className="w-full px-3 py-2.5 rounded-2xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    خلاصه طرح پژوهشی
                  </label>
                  <textarea
                    rows={3}
                    value={proposalSummary}
                    onChange={e => setProposalSummary(e.target.value)}
                    placeholder="خلاصه‌ای از صورت مسئله، روش‌شناسی و دستاورد احتمالی..."
                    className="w-full p-3 rounded-2xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    اهداف مشخص پروژه
                  </label>
                  <textarea
                    rows={2}
                    value={proposalObjectives}
                    onChange={e => setProposalObjectives(e.target.value)}
                    placeholder="۱. ساخت نمونه اولیه ۲. ارائه مقاله دانش‌آموزی..."
                    className="w-full p-3 rounded-2xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    مدت زمان پیشنهادی (ماه)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={proposalDuration}
                    onChange={e => setProposalDuration(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-2xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>ثبت پیشنهاد پروژه</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedGroupForProposal(null);
                      setProposalStatusMessage(null);
                    }}
                    className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold"
                  >
                    انصراف
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Group Detail Modal */}
      <AnimatePresence>
        {groupDetailModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl glass-panel p-6 sm:p-8 shadow-2xl border border-white/20 dark:border-slate-800 text-right space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
                <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                  {renderGroupIcon(groupDetailModal.iconName)}
                  <span>{groupDetailModal.name}</span>
                </h3>
                <button
                  onClick={() => setGroupDetailModal(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <p className="leading-relaxed">{groupDetailModal.description}</p>
                <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/60 space-y-1">
                  <div className="font-bold text-slate-800 dark:text-slate-200">مشخصات گروه:</div>
                  <div>دسته تخصصی: {groupDetailModal.category}</div>
                  <div>سرپرست علمی: {groupDetailModal.leadName}</div>
                  <div>تعداد اعضا: {groupDetailModal.memberCount} پژوهشگر دانش‌آموز</div>
                  <div>پروژه‌های در حال اجرا: {groupDetailModal.activeProjectsCount} پروژه</div>
                </div>
              </div>

              <button
                onClick={() => setGroupDetailModal(null)}
                className="w-full py-2.5 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold"
              >
                بستن
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
