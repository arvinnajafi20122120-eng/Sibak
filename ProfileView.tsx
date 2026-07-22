import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import { User as UserIcon, Edit3, Award, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProfileView: React.FC = () => {
  const { currentUser, updateUserProfile, requests, proposals } = useApp();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');

  if (!currentUser) {
    return (
      <div className="py-20 text-center text-slate-400 font-bold">
        لطفاً ابتدا وارد حساب کاربری خود شوید.
      </div>
    );
  }

  // Filter requests and proposals for current user
  const myRequests = requests.filter(r => r.userId === currentUser.id);
  const myProposals = proposals.filter(p => p.userId === currentUser.id);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, bio });
    setEditModalOpen(false);
  };

  return (
    <div className="space-y-8 pb-16 text-right">
      {/* Profile Header Card */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-8 border border-white/20 dark:border-slate-800 shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white font-black text-2xl shadow-xl">
                <UserIcon className="w-10 h-10" />
              </div>
              <button
                onClick={() => {
                  setName(currentUser.name);
                  setBio(currentUser.bio || '');
                  setEditModalOpen(true);
                }}
                className="absolute -bottom-2 -left-2 p-2 rounded-xl bg-emerald-500 text-white shadow-md hover:bg-emerald-600 transition-all"
                title="ویرایش نام"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-right">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                  {currentUser.name}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  currentUser.role === 'admin'
                    ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400'
                    : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                }`}>
                  {currentUser.role === 'admin' ? 'مدیر ارشد سیبک' : 'پژوهشگر دانش‌آموز'}
                </span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                <span>عضویت: {currentUser.createdAt}</span>
              </p>

              {currentUser.bio && (
                <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 leading-relaxed">
                  {currentUser.bio}
                </p>
              )}
            </div>
          </div>

          <SibakLogo size="md" className="shrink-0" />
        </div>
      </div>

      {/* User's Submitted Collaboration Requests */}
      <div className="space-y-4 rounded-3xl glass-panel p-6 border border-white/20 dark:border-slate-800">
        <h2 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200/60 dark:border-slate-800 pb-3">
          <Award className="w-5 h-5 text-emerald-500" />
          <span>درخواست‌های همکاری پژوهشی ثبت‌شده</span>
        </h2>

        {myRequests.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs font-medium">
            هنوز درخواستی ارسال نکرده‌اید.
          </div>
        ) : (
          <div className="space-y-3">
            {myRequests.map(r => (
              <div
                key={r.id}
                className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-extrabold text-slate-900 dark:text-white">{r.groupName}</div>
                  <p className="text-slate-500 mt-1">{r.pitch}</p>
                </div>
                <div className="shrink-0">
                  {r.status === 'approved' && (
                    <span className="px-3 py-1 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                      تأیید شده
                    </span>
                  )}
                  {r.status === 'pending' && (
                    <span className="px-3 py-1 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold">
                      در انتظار بررسی
                    </span>
                  )}
                  {r.status === 'rejected' && (
                    <span className="px-3 py-1 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold">
                      رد شده
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {editModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md rounded-3xl glass-panel p-6 shadow-2xl border border-white/20 dark:border-slate-800 text-right space-y-4"
            >
              <h3 className="font-black text-base text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                ویرایش اطلاعات پروفایل
              </h3>

              <form onSubmit={handleSaveProfile} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    بیوگرافی پژوهشی
                  </label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    className="w-full p-2.5 rounded-xl glass-input text-xs"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-white font-bold text-xs"
                  >
                    ذخیره تغییرات
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
                  >
                    انصراف
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
