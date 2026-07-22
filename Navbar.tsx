import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SibakLogo } from './SibakLogo';
import {
  Sparkles,
  Sun,
  Moon,
  User as UserIcon,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
  Layers,
  FileSpreadsheet,
  Megaphone,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const {
    currentUser,
    theme,
    toggleTheme,
    activeTab,
    setActiveTab,
    logout,
    requests,
    announcements,
    isSupabaseConnected
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Unread pending requests count for admin
  const pendingRequestsCount = requests.filter(r => r.status === 'pending').length;
  // Important announcements count
  const importantAnnouncementsCount = announcements.filter(a => a.isImportant).length;

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-6 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto rounded-2xl glass-panel px-4 sm:px-6 py-3 flex items-center justify-between shadow-lg border border-white/20 dark:border-slate-800/60 backdrop-blur-xl">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('collaboration')}
            className="flex items-center gap-3 group text-right focus:outline-none"
          >
            <SibakLogo size="md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-black bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
                  سیبک
                </span>
                <span className="hidden sm:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 whitespace-nowrap">
                  گروه علمی و پژوهشی
                </span>
                <span className={`hidden md:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-full items-center gap-1 border whitespace-nowrap ${
                  isSupabaseConnected
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30'
                }`} title={isSupabaseConnected ? 'دیتابیس Supabase متصل و برخط است' : 'در حال بررسی اتصال به Supabase'}>
                  <Database className="w-3 h-3" />
                  <span>Supabase {isSupabaseConnected ? 'فعال' : 'برخط'}</span>
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                سامانه هوشمند مدیریت پروژه‌ها و درخواست‌های علمی
              </p>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/60 dark:bg-slate-800/40 p-1.5 rounded-xl border border-slate-200/50 dark:border-slate-700/50">
          <button
            onClick={() => setActiveTab('collaboration')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              activeTab === 'collaboration'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-200/80 dark:border-slate-800'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>گروه‌های پژوهشی</span>
          </button>

          <button
            onClick={() => setActiveTab('proposals')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              activeTab === 'proposals'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-200/80 dark:border-slate-800'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>پیشنهاد پروژه‌ها</span>
          </button>

          <button
            onClick={() => setActiveTab('announcements')}
            className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              activeTab === 'announcements'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-200/80 dark:border-slate-800'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span>اطلاعیه‌ها</span>
            {importantAnnouncementsCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
            )}
          </button>

          {currentUser?.role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeTab === 'admin'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                  : 'text-purple-600 dark:text-purple-400 hover:bg-purple-500/10'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>داشبورد مدیر ارشد</span>
              {pendingRequestsCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white animate-pulse">
                  {pendingRequestsCount}
                </span>
              )}
            </button>
          )}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors border border-slate-200/50 dark:border-slate-700/50"
            title={theme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* User Profile / Auth State */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors border border-slate-200/50 dark:border-slate-700/50"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                  <UserIcon className="w-3.5 h-3.5" />
                </div>
                <span className="hidden sm:inline text-xs font-bold text-slate-800 dark:text-slate-200 max-w-[100px] truncate">
                  {currentUser.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <AnimatePresence>
                {userDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute left-0 mt-2 w-56 rounded-2xl glass-panel p-2 shadow-2xl border border-slate-200 dark:border-slate-800 z-50 text-right"
                  >
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{currentUser.name}</p>
                      <div className="mt-1 flex items-center gap-1 text-[10px]">
                        <span className={`px-2 py-0.5 rounded-full font-bold ${
                          currentUser.role === 'admin' 
                            ? 'bg-purple-500/15 text-purple-600 dark:text-purple-400' 
                            : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        }`}>
                          {currentUser.role === 'admin' ? 'مدیر ارشد سیبک' : 'پژوهشگر دانش‌آموز'}
                        </span>
                      </div>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          setActiveTab('profile');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-right px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl flex items-center gap-2"
                      >
                        <UserIcon className="w-4 h-4 text-emerald-500" />
                        <span>پروفایل من</span>
                      </button>

                      {currentUser.role === 'admin' && (
                        <button
                          onClick={() => {
                            setActiveTab('admin');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-right px-3 py-2 text-xs font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-500/10 rounded-xl flex items-center gap-2"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>پنل مدیریت ارشد</span>
                        </button>
                      )}

                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-right px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-xl flex items-center gap-2 mt-1 border-t border-slate-100 dark:border-slate-800"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>خروج از حساب</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 text-white hover:bg-emerald-600 shadow-md shadow-emerald-500/20 transition-all"
            >
              <UserIcon className="w-3.5 h-3.5" />
              <span>ورود / ثبت‌نام</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl glass-panel p-4 shadow-xl border border-white/20 dark:border-slate-800 text-right space-y-2 overflow-hidden"
          >
            <button
              onClick={() => {
                setActiveTab('collaboration');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold ${
                activeTab === 'collaboration'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4" />
                <span>گروه‌های پژوهشی</span>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('proposals');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold ${
                activeTab === 'proposals'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4" />
                <span>پیشنهاد پروژه‌ها</span>
              </div>
            </button>

            <button
              onClick={() => {
                setActiveTab('announcements');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold ${
                activeTab === 'announcements'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4" />
                <span>اطلاعیه‌ها</span>
              </div>
            </button>

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => {
                  setActiveTab('admin');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-400"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>داشبورد مدیریتی</span>
                </div>
                {pendingRequestsCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-bold">
                    {pendingRequestsCount} درخواست
                  </span>
                )}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
