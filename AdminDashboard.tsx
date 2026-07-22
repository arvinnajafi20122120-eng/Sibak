import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import {
  ShieldCheck,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  UserX,
  UserCheck,
  Shield,
  Layers,
  FileSpreadsheet,
  Activity,
  Search,
  MessageSquare,
  AlertCircle,
  TrendingUp,
  Award,
  Filter,
  Check,
  X,
  Megaphone,
  Plus,
  Trash2,
  FolderPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { RequestStatus, ProposalStatus, UserRole } from '../types';

export const AdminDashboard: React.FC = () => {
  const {
    requests,
    reviewCollaborationRequest,
    deleteCollaborationRequest,
    proposals,
    reviewProjectProposal,
    deleteProjectProposal,
    users,
    toggleUserBan,
    changeUserRole,
    groups,
    addResearchGroup,
    deleteResearchGroup,
    updateGroupInfo,
    logs,
    addAnnouncement
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<
    'requests' | 'users' | 'proposals' | 'groups' | 'logs'
  >('requests');

  // Filter states
  const [requestFilter, setRequestFilter] = useState<RequestStatus | 'all'>('pending');
  const [userSearch, setUserSearch] = useState('');
  const [reviewModalRequest, setReviewModalRequest] = useState<string | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  // Announcement modal state
  const [announcementModalOpen, setAnnouncementModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annCategory, setAnnCategory] = useState<'عمومی' | 'شیمی پژوهان' | 'فارسی‌یار' | 'ریبیولوژی کبیر'>('عمومی');
  const [annImportant, setAnnImportant] = useState(false);

  // New Group Modal State
  const [newGroupModalOpen, setNewGroupModalOpen] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupCategory, setGroupCategory] = useState('');
  const [groupDesc, setGroupDesc] = useState('');
  const [groupLead, setGroupLead] = useState('');
  const [groupTags, setGroupTags] = useState('');

  // Group edit state
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [editingGroupDesc, setEditingGroupDesc] = useState('');

  // Filtered lists
  const filteredRequests = requests.filter(r => {
    if (requestFilter === 'all') return true;
    return r.status === requestFilter;
  });

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.role.toLowerCase().includes(userSearch.toLowerCase())
  );

  // Quick stats
  const pendingRequestsCount = requests.filter(r => r.status === 'pending').length;
  const pendingProposalsCount = proposals.filter(p => p.status === 'pending').length;
  const totalBannedUsers = users.filter(u => u.isBanned).length;

  return (
    <div className="space-y-8 pb-16 text-right">
      {/* Top Banner Header */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-8 border border-purple-500/20 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <SibakLogo size="lg" />
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-400 text-xs font-black">
                <ShieldCheck className="w-4 h-4" />
                <span>پنل اختصاصی مدیر ارشد سیبک</span>
              </div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                داشبورد مدیریت ارشد و نظارت بر پژوهش‌ها
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                تأیید درخواست‌های همکاری، مدیریت کاربران و بن/رفع‌بن، بررسی پیشنهاد پروژه‌ها و گزارش فعالیت‌ها
              </p>
            </div>
          </div>

          <button
            onClick={() => setAnnouncementModalOpen(true)}
            className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-bold shadow-lg shadow-purple-600/20 transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <Megaphone className="w-4 h-4" />
            <span>ارسال پیام همگانی جدید</span>
          </button>
        </div>

        {/* Quick Overview Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-200/60 dark:border-slate-800/80">
          <div className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800">
            <div className="text-[11px] font-bold text-slate-500">درخواست‌های همکاری در انتظار</div>
            <div className="text-xl font-black text-amber-500 mt-1 flex items-center gap-2">
              <span>{pendingRequestsCount}</span>
              <span className="text-[10px] font-normal text-slate-400">مورد</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800">
            <div className="text-[11px] font-bold text-slate-500">پیشنهاد پروژه‌های جدید</div>
            <div className="text-xl font-black text-cyan-500 mt-1 flex items-center gap-2">
              <span>{pendingProposalsCount}</span>
              <span className="text-[10px] font-normal text-slate-400">مورد</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800">
            <div className="text-[11px] font-bold text-slate-500">کل کاربران ثبت‌شده</div>
            <div className="text-xl font-black text-emerald-500 mt-1 flex items-center gap-2">
              <span>{users.length}</span>
              <span className="text-[10px] font-normal text-slate-400">نفر</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800">
            <div className="text-[11px] font-bold text-slate-500">کاربران مسدود شده</div>
            <div className="text-xl font-black text-rose-500 mt-1 flex items-center gap-2">
              <span>{totalBannedUsers}</span>
              <span className="text-[10px] font-normal text-slate-400">نفر</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar bg-slate-100/80 dark:bg-slate-800/60 p-2 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
        <button
          onClick={() => setActiveAdminTab('requests')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
            activeAdminTab === 'requests'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>درخواست‌های همکاری ({pendingRequestsCount})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('users')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
            activeAdminTab === 'users'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>مدیریت کاربران</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('proposals')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
            activeAdminTab === 'proposals'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>پیشنهاد پروژه‌ها ({pendingProposalsCount})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('groups')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
            activeAdminTab === 'groups'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>مدیریت گروه‌ها</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('logs')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
            activeAdminTab === 'logs'
              ? 'bg-purple-600 text-white shadow-md'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>گزارش‌ها و تاریخچه</span>
        </button>
      </div>

      {/* TAB 1: Collaboration Requests */}
      {activeAdminTab === 'requests' && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/40 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800">
            <h3 className="font-black text-sm text-slate-800 dark:text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-purple-500" />
              <span>فیلتر وضعیت درخواست‌های همکاری:</span>
            </h3>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setRequestFilter('pending')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  requestFilter === 'pending'
                    ? 'bg-amber-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                در انتظار بررسی
              </button>
              <button
                onClick={() => setRequestFilter('approved')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  requestFilter === 'approved'
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                تأیید شده
              </button>
              <button
                onClick={() => setRequestFilter('rejected')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  requestFilter === 'rejected'
                    ? 'bg-rose-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                رد شده
              </button>
              <button
                onClick={() => setRequestFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  requestFilter === 'all'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                همه
              </button>
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="py-12 text-center rounded-3xl glass-panel text-slate-400">
              درخواستی با این فیلتر یافت نشد.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredRequests.map(req => (
                <div
                  key={req.id}
                  className="p-5 rounded-3xl glass-card border border-white/20 dark:border-slate-800 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {req.userName}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400">
                        {req.groupName}
                      </span>
                      <span className="text-[10px] text-slate-400">{req.submittedAt}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-slate-50/50 dark:bg-slate-900/50 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <span className="font-bold text-purple-600 dark:text-purple-400">متن انگیزه همکاری: </span>
                    {req.pitch}
                  </p>

                  {req.adminNote && (
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-bold">یادداشت ثبت‌شده: </span>
                      {req.adminNote}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-1 text-xs">
                      {req.status === 'pending' && (
                        <span className="text-amber-500 font-bold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          در انتظار بررسی
                        </span>
                      )}
                      {req.status === 'approved' && (
                        <span className="text-emerald-500 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          تأیید شده
                        </span>
                      )}
                      {req.status === 'rejected' && (
                        <span className="text-rose-500 font-bold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" />
                          رد شده
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          reviewCollaborationRequest(
                            req.id,
                            'approved',
                            'درخواست همکاری شما با موفقیت توسط مدیر ارشد تأیید گردید.'
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>تأیید سریع</span>
                      </button>

                      <button
                        onClick={() => {
                          reviewCollaborationRequest(
                            req.id,
                            'rejected',
                            'درخواست همکاری شما متأسفانه پس از بررسی اولیه پذیرفته نشد.'
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>رد درخواست</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: User Management */}
      {activeAdminTab === 'users' && (
        <section className="space-y-4">
          <div className="relative">
            <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={userSearch}
              onChange={e => setUserSearch(e.target.value)}
              placeholder="جستجوی کاربر بر اساس نام..."
              className="w-full pr-10 pl-4 py-3 rounded-2xl glass-input text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredUsers.map(user => (
              <div
                key={user.id}
                className={`p-5 rounded-3xl glass-card border transition-all ${
                  user.isBanned
                    ? 'border-rose-500/30 bg-rose-500/5'
                    : 'border-white/20 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 font-bold text-sm">
                    {user.name.charAt(0)}
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {user.name}
                      </h4>

                      {user.isBanned ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30">
                          مسدود شده
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          فعال
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">تاریخ عضویت: {user.createdAt}</p>
                  </div>
                </div>

                {/* User Role and Ban Actions */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-xs">
                    <span className="text-slate-400">نقش:</span>
                    <select
                      value={user.role}
                      onChange={e => changeUserRole(user.id, e.target.value as UserRole)}
                      className="px-2 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      <option value="student">دانش‌آموز</option>
                      <option value="admin">مدیر ارشد</option>
                    </select>
                  </div>

                  <button
                    onClick={() => toggleUserBan(user.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                      user.isBanned
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                        : 'bg-rose-500/15 hover:bg-rose-500/25 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {user.isBanned ? (
                      <>
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>رفع بن کاربر</span>
                      </>
                    ) : (
                      <>
                        <UserX className="w-3.5 h-3.5" />
                        <span>بن کردن کاربر</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 3: Project Proposals Review */}
      {activeAdminTab === 'proposals' && (
        <section className="space-y-4">
          {proposals.length === 0 ? (
            <div className="py-12 text-center rounded-3xl glass-panel text-slate-400">
              هنوز پیشنهادی ثبت نشده است.
            </div>
          ) : (
            <div className="space-y-4">
              {proposals.map(prop => (
                <div
                  key={prop.id}
                  className="p-5 rounded-3xl glass-card border border-white/20 dark:border-slate-800 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        {prop.groupName}
                      </span>
                      <h4 className="text-sm font-black text-slate-900 dark:text-white mt-1">
                        {prop.title}
                      </h4>
                    </div>

                    <div className="text-left text-xs text-slate-400">
                      <div>طراح: {prop.userName}</div>
                      <div>مدت پیشنهادی: {prop.durationMonths} ماه</div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    <p className="leading-relaxed">
                      <span className="font-bold">خلاصه طرح: </span>
                      {prop.summary}
                    </p>
                    {prop.objectives && (
                      <p className="leading-relaxed text-slate-500">
                        <span className="font-bold text-slate-700 dark:text-slate-300">اهداف: </span>
                        {prop.objectives}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-bold text-slate-500">
                      وضعیت: {prop.status === 'approved' ? 'تأیید شده' : prop.status === 'rejected' ? 'رد شده' : 'در انتظار بررسی'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          reviewProjectProposal(
                            prop.id,
                            'approved',
                            'طرح پژوهشی تأیید شد و منابع مورد نیاز اختصاص یافت.'
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>تأیید طرح</span>
                      </button>

                      <button
                        onClick={() => {
                          reviewProjectProposal(
                            prop.id,
                            'rejected',
                            'طرح پژوهشی نیازمند بازبینی مجدد و اصلاح متدولوژی است.'
                          );
                        }}
                        className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>رد یا نیاز به بازبینی</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: Groups Management */}
      {activeAdminTab === 'groups' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FolderPlus className="w-5 h-5 text-purple-500" />
              <span>مدیریت گروه‌های پژوهشی</span>
            </h3>

            <button
              onClick={() => setNewGroupModalOpen(true)}
              className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>تعریف گروه پژوهشی جدید</span>
            </button>
          </div>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {groups.map(g => (
              <div
                key={g.id}
                className="p-6 rounded-3xl glass-card border border-white/20 dark:border-slate-800 space-y-4 relative group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-sm text-slate-900 dark:text-white">
                    {g.name}
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    {g.category}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {g.description}
                </p>

                <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>راهنما / سرپرست: {g.leadName}</div>
                  <div>اعضای فعال: {g.memberCount} نفر</div>
                  <div>پروژه‌های در حال اجرا: {g.activeProjectsCount}</div>
                </div>

                {editingGroupId === g.id ? (
                  <div className="space-y-2 pt-2">
                    <textarea
                      rows={3}
                      value={editingGroupDesc}
                      onChange={e => setEditingGroupDesc(e.target.value)}
                      className="w-full p-2.5 rounded-xl glass-input text-xs"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          updateGroupInfo(g.id, editingGroupDesc);
                          setEditingGroupId(null);
                        }}
                        className="flex-1 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-xl"
                      >
                        ذخیره
                      </button>
                      <button
                        onClick={() => setEditingGroupId(null)}
                        className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs rounded-xl"
                      >
                        انصراف
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        setEditingGroupId(g.id);
                        setEditingGroupDesc(g.description);
                      }}
                      className="flex-1 py-2 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-bold transition-colors"
                    >
                      ویرایش توضیحات
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm(`آیا از حذف گروه پژوهشی «${g.name}» اطمینان دارید؟`)) {
                          deleteResearchGroup(g.id);
                        }
                      }}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 text-xs font-bold transition-colors"
                      title="حذف گروه"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </section>
        </div>
      )}

      {/* TAB 5: Activity Logs & Reports */}
      {activeAdminTab === 'logs' && (
        <section className="space-y-4 rounded-3xl glass-panel p-6 border border-white/20 dark:border-slate-800">
          <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/60 dark:border-slate-800 pb-3">
            <Activity className="w-5 h-5 text-purple-500" />
            <span>تاریخچه کامل فعالیت‌ها و گزارش‌های سامانه</span>
          </h3>

          <div className="space-y-3">
            {logs.map(log => (
              <div
                key={log.id}
                className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/80 flex items-center justify-between text-xs gap-3"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-slate-900 dark:text-white">
                      {log.actorName}
                    </span>
                    <span className="px-2 py-0.2 rounded-md bg-purple-500/10 text-purple-600 text-[10px] font-bold">
                      {log.action}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-[11px]">{log.details}</p>
                </div>

                <span className="text-[10px] text-slate-400 font-mono shrink-0">
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Announcement Creation Modal */}
      <AnimatePresence>
        {announcementModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md rounded-3xl glass-panel p-6 shadow-2xl border border-white/20 dark:border-slate-800 text-right space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-purple-500" />
                  <span>ایجاد و ارسال پیام همگانی (اطلاعیه)</span>
                </h3>
                <button
                  onClick={() => setAnnouncementModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={e => {
                  e.preventDefault();
                  if (!annTitle || !annContent) return;
                  addAnnouncement(annTitle, annContent, annCategory, annImportant);
                  setAnnouncementModalOpen(false);
                  setAnnTitle('');
                  setAnnContent('');
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    عنوان پیام همگانی
                  </label>
                  <input
                    type="text"
                    value={annTitle}
                    onChange={e => setAnnTitle(e.target.value)}
                    placeholder="عنوان پیام عمومی مدیر ارشد..."
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    متن کامل پیام همگانی
                  </label>
                  <textarea
                    rows={4}
                    value={annContent}
                    onChange={e => setAnnContent(e.target.value)}
                    placeholder="متن عمومی جهت نمایش برای تمامی کاربران سامانه سیبک..."
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      دسته‌بندی پیام
                    </label>
                    <select
                      value={annCategory}
                      onChange={e => setAnnCategory(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl glass-input text-xs"
                    >
                      <option value="عمومی">عمومی</option>
                      <option value="شیمی پژوهان">شیمی پژوهان</option>
                      <option value="فارسی‌یار">فارسی‌یار</option>
                      <option value="ریبیولوژی کبیر">ریبیولوژی کبیر</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="important"
                      checked={annImportant}
                      onChange={e => setAnnImportant(e.target.checked)}
                      className="w-4 h-4 rounded text-purple-600"
                    />
                    <label htmlFor="important" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      پیام همگانی مهم و فوری
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md"
                >
                  ارسال پیام همگانی به همه کاربران
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* New Research Group Creation Modal */}
        {newGroupModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl glass-panel p-6 shadow-2xl border border-white/20 dark:border-slate-800 text-right space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <FolderPlus className="w-4 h-4 text-emerald-500" />
                  <span>تعریف گروه پژوهشی جدید</span>
                </h3>
                <button
                  onClick={() => setNewGroupModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={e => {
                  e.preventDefault();
                  if (!groupName.trim() || !groupCategory.trim() || !groupDesc.trim()) return;

                  const tagsList = groupTags
                    .split(',')
                    .map(t => t.trim())
                    .filter(Boolean);

                  addResearchGroup({
                    name: groupName,
                    category: groupCategory,
                    description: groupDesc,
                    leadName: groupLead || 'مدیر ارشد',
                    avatar: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=300&auto=format&fit=crop&q=80',
                    bgGradient: 'from-emerald-600/20 via-teal-500/20 to-cyan-500/20',
                    accentColor: 'emerald',
                    tags: tagsList.length ? tagsList : ['پژوهش', 'دانش‌آموزی'],
                    iconName: 'FlaskConical'
                  });

                  setGroupName('');
                  setGroupCategory('');
                  setGroupDesc('');
                  setGroupLead('');
                  setGroupTags('');
                  setNewGroupModalOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    نام گروه پژوهشی
                  </label>
                  <input
                    type="text"
                    value={groupName}
                    onChange={e => setGroupName(e.target.value)}
                    placeholder="مثلاً: گروه پژوهشی هوش مصنوعی و رباتیک"
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    دسته‌بندی علمی
                  </label>
                  <input
                    type="text"
                    value={groupCategory}
                    onChange={e => setGroupCategory(e.target.value)}
                    placeholder="مثلاً: علوم کامپیوتر و هوش مصنوعی"
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    نام استاد راهنما / سرپرست گروه
                  </label>
                  <input
                    type="text"
                    value={groupLead}
                    onChange={e => setGroupLead(e.target.value)}
                    placeholder="نام استاد راهنما یا مدیر ارشد..."
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    توضیحات و اهداف گروه
                  </label>
                  <textarea
                    rows={3}
                    value={groupDesc}
                    onChange={e => setGroupDesc(e.target.value)}
                    placeholder="توضیح کامل درباره حوزه فعالیت و زمینه تحقیقاتی..."
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    برچسب‌های کلیدی (با کاما جدا کنید)
                  </label>
                  <input
                    type="text"
                    value={groupTags}
                    onChange={e => setGroupTags(e.target.value)}
                    placeholder="هوش مصنوعی, پردازش تصویر, یادگیری ماشین"
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs shadow-md"
                >
                  ایجاد و ثبت گروه پژوهشی
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
