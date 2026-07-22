import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  User,
  ResearchGroup,
  CollaborationRequest,
  ProjectProposal,
  Announcement,
  ActivityLog,
  UserRole,
  RequestStatus,
  ProposalStatus
} from '../types';
import {
  INITIAL_RESEARCH_GROUPS,
  INITIAL_USERS,
  INITIAL_COLLABORATION_REQUESTS,
  INITIAL_PROJECT_PROPOSALS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ACTIVITY_LOGS
} from '../mockData';
import {
  isSupabaseConfigured,
  testSupabaseConnection,
  fetchFromSupabase,
  saveToSupabase,
  saveBatchToSupabase,
  deleteFromSupabase
} from '../lib/supabase';

interface AppContextType {
  currentUser: User | null;
  theme: 'dark' | 'light';
  groups: ResearchGroup[];
  requests: CollaborationRequest[];
  proposals: ProjectProposal[];
  users: User[];
  announcements: Announcement[];
  logs: ActivityLog[];
  activeTab: string;
  isSupabaseConnected: boolean;

  setActiveTab: (tab: string) => void;
  toggleTheme: () => void;
  login: (name: string, role?: UserRole) => boolean;
  loginByName: (nameInput: string) => { success: boolean; isAdmin?: boolean; message?: string };
  signup: (name: string, role?: UserRole) => void;
  logout: () => void;
  switchDemoUser: (userId: string) => void;
  updateUserProfile: (data: Partial<User>) => void;

  submitCollaborationRequest: (groupId: string, pitch: string) => { success: boolean; message: string };
  reviewCollaborationRequest: (requestId: string, status: RequestStatus, adminNote: string) => void;

  submitProjectProposal: (groupId: string, title: string, summary: string, objectives: string, durationMonths: number) => { success: boolean; message: string };
  reviewProjectProposal: (proposalId: string, status: ProposalStatus, adminFeedback: string) => void;
  toggleProposalLike: (proposalId: string) => void;

  toggleUserBan: (userId: string) => void;
  changeUserRole: (userId: string, newRole: UserRole) => void;

  addAnnouncement: (title: string, content: string, category: Announcement['category'], isImportant: boolean) => void;
  deleteAnnouncement: (id: string) => void;
  deleteResearchGroup: (id: string) => void;
  addResearchGroup: (group: Omit<ResearchGroup, 'id' | 'memberCount' | 'activeProjectsCount'>) => void;
  deleteCollaborationRequest: (id: string) => void;
  deleteProjectProposal: (id: string) => void;
  updateGroupInfo: (groupId: string, description: string) => void;
  
  isGroupApprovedForUser: (groupId: string) => boolean;
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('sibak_theme');
    return (saved as 'dark' | 'light') || 'dark';
  });

  // Navigation tab state
  const [activeTab, setActiveTab] = useState<string>('collaboration');

  // Helper to filter out legacy mock items from localStorage
  const filterLegacyMock = <T extends { id: string }>(savedKey: string, initial: T[]): T[] => {
    const saved = localStorage.getItem(savedKey);
    if (!saved) return initial;
    try {
      const parsed = JSON.parse(saved) as T[];
      if (!Array.isArray(parsed)) return initial;
      // Remove legacy mock IDs
      const cleaned = parsed.filter(item => !/^(user|group|req|prop|ann|log)-[1-9]\d*$/.test(item.id));
      if (cleaned.length !== parsed.length) {
        localStorage.setItem(savedKey, JSON.stringify(cleaned));
      }
      return cleaned;
    } catch {
      return initial;
    }
  };

  // Load or initialize state from localStorage (excluding legacy mock data)
  const [users, setUsers] = useState<User[]>(() => filterLegacyMock('sibak_users', INITIAL_USERS));

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedId = localStorage.getItem('sibak_current_user_id');
    if (savedId) {
      const found = users.find(u => u.id === savedId);
      if (found) return found;
    }
    return null;
  });

  const [groups, setGroups] = useState<ResearchGroup[]>(() => filterLegacyMock('sibak_groups', INITIAL_RESEARCH_GROUPS));

  const [requests, setRequests] = useState<CollaborationRequest[]>(() => filterLegacyMock('sibak_requests', INITIAL_COLLABORATION_REQUESTS));

  const [proposals, setProposals] = useState<ProjectProposal[]>(() => filterLegacyMock('sibak_proposals', INITIAL_PROJECT_PROPOSALS));

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => filterLegacyMock('sibak_announcements', INITIAL_ANNOUNCEMENTS));

  const [logs, setLogs] = useState<ActivityLog[]>(() => filterLegacyMock('sibak_logs', INITIAL_ACTIVITY_LOGS));

  const [isSupabaseConnected, setIsSupabaseConnected] = useState<boolean>(isSupabaseConfigured);

  // Initial load from Supabase if configured
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    async function loadSupabaseData() {
      try {
        const isHealthy = await testSupabaseConnection();
        setIsSupabaseConnected(isHealthy);

        const [
          remoteUsers,
          remoteGroups,
          remoteRequests,
          remoteProposals,
          remoteAnnouncements,
          remoteLogs
        ] = await Promise.all([
          fetchFromSupabase<User>('users'),
          fetchFromSupabase<ResearchGroup>('groups'),
          fetchFromSupabase<CollaborationRequest>('requests', 'collaboration_requests'),
          fetchFromSupabase<ProjectProposal>('projects', 'project_proposals'),
          fetchFromSupabase<Announcement>('announcements'),
          fetchFromSupabase<ActivityLog>('activity_logs')
        ]);

        if (isHealthy) {
          setUsers(remoteUsers || []);
          setGroups(remoteGroups || []);
          setRequests(remoteRequests || []);
          setProposals(remoteProposals || []);
          setAnnouncements(remoteAnnouncements || []);
          setLogs(remoteLogs || []);
        } else {
          if (remoteUsers && remoteUsers.length > 0) setUsers(remoteUsers);
          if (remoteGroups && remoteGroups.length > 0) setGroups(remoteGroups);
          if (remoteRequests && remoteRequests.length > 0) setRequests(remoteRequests);
          if (remoteProposals && remoteProposals.length > 0) setProposals(remoteProposals);
          if (remoteAnnouncements && remoteAnnouncements.length > 0) setAnnouncements(remoteAnnouncements);
          if (remoteLogs && remoteLogs.length > 0) setLogs(remoteLogs);
        }
      } catch (err) {
        console.warn('Failed initial Supabase sync:', err);
      }
    }

    loadSupabaseData();
  }, []);

  // Sync to localStorage and Supabase
  useEffect(() => {
    localStorage.setItem('sibak_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('sibak_users', JSON.stringify(users));
    saveBatchToSupabase('users', users);
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('sibak_current_user_id', currentUser.id);
      saveToSupabase('users', currentUser);
    } else {
      localStorage.removeItem('sibak_current_user_id');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sibak_groups', JSON.stringify(groups));
    saveBatchToSupabase('groups', groups);
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('sibak_requests', JSON.stringify(requests));
    saveBatchToSupabase('requests', requests, 'collaboration_requests');
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('sibak_proposals', JSON.stringify(proposals));
    saveBatchToSupabase('projects', proposals, 'project_proposals');
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem('sibak_announcements', JSON.stringify(announcements));
    saveBatchToSupabase('announcements', announcements);
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('sibak_logs', JSON.stringify(logs));
    saveBatchToSupabase('activity_logs', logs);
  }, [logs]);

  // Helper log function
  const addLog = (actorName: string, actorRole: UserRole, action: string, details: string, type: ActivityLog['type']) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} - ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const newLog: ActivityLog = {
      id: 'log-' + Date.now(),
      timestamp: formattedDate,
      actorName,
      actorRole,
      action,
      details,
      type
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const loginByName = (nameInput: string): { success: boolean; isAdmin?: boolean; message?: string } => {
    const cleanInput = nameInput.trim();
    if (!cleanInput) {
      return { success: false, message: 'لطفاً نام خود را وارد کنید.' };
    }

    // Secret code check for Super Admin
    if (cleanInput === 'admin_sibak/12') {
      let adminUser = users.find(u => u.role === 'admin');
      if (!adminUser) {
        adminUser = {
          id: 'admin-super',
          name: 'مدیر ارشد سیبک',
          role: 'admin',
          bio: 'مدیریت کل سیستم پژوهشی سیبک',
          isBanned: false,
          createdAt: new Date().toLocaleDateString('fa-IR')
        };
        setUsers(prev => [adminUser!, ...prev]);
      }
      setCurrentUser(adminUser);
      setActiveTab('admin');
      triggerConfetti();
      addLog(adminUser.name, 'admin', 'ورود با کد مخفی', 'مدیر ارشد با وارد کردن کد اختصاصی وارد حالت مدیریت شد.', 'user');
      return { success: true, isAdmin: true };
    }

    // Standard user login or signup by name
    const foundUser = users.find(u => u.name.trim().toLowerCase() === cleanInput.toLowerCase());
    if (foundUser) {
      if (foundUser.isBanned) {
        return { success: false, message: 'حساب کاربری شما مسدود (بن) شده است.' };
      }
      setCurrentUser(foundUser);
      addLog(foundUser.name, foundUser.role, 'ورود به سامانه', `کاربر ${foundUser.name} وارد سامانه شد.`, 'user');
      triggerConfetti();
      return { success: true, isAdmin: foundUser.role === 'admin' };
    } else {
      // Auto register new student user by name
      const newUser: User = {
        id: 'user-' + Date.now(),
        name: cleanInput,
        role: 'student',
        bio: 'دانش‌آموز پژوهشگر پلتفرم سیبک',
        isBanned: false,
        createdAt: new Date().toLocaleDateString('fa-IR')
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      triggerConfetti();
      addLog(newUser.name, newUser.role, 'ثبت‌نام جدید', `کاربر جدید ${newUser.name} عضو سامانه شد.`, 'user');
      return { success: true, isAdmin: false };
    }
  };

  const login = (name: string, role?: UserRole): boolean => {
    const found = users.find(u => u.name.toLowerCase() === name.toLowerCase());
    if (found) {
      if (found.isBanned) {
        alert('حساب کاربری شما مسدود (بن) شده است.');
        return false;
      }
      setCurrentUser(found);
      addLog(found.name, found.role, 'ورود به سامانه', `کاربر ${found.name} وارد سیستم شد.`, 'user');
      return true;
    } else {
      const newUser: User = {
        id: 'user-' + Date.now(),
        name: name,
        role: role || 'student',
        bio: 'دانش‌آموز پژوهشگر پلتفرم سیبک',
        isBanned: false,
        createdAt: new Date().toLocaleDateString('fa-IR')
      };
      setUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      addLog(newUser.name, newUser.role, 'ثبت‌نام جدید', `کاربر جدید ${newUser.name} ثبت‌نام کرد.`, 'user');
      return true;
    }
  };

  const signup = (name: string, role: UserRole = 'student') => {
    const newUser: User = {
      id: 'user-' + Date.now(),
      name,
      role,
      bio: 'علاقه‌مند به پژوهش‌های گروهی دانش‌آموزی در سیبک.',
      isBanned: false,
      createdAt: new Date().toLocaleDateString('fa-IR')
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    triggerConfetti();
    addLog(newUser.name, newUser.role, 'ثبت‌نام کاربر', `حساب کاربری جدید برای ${newUser.name} ایجاد شد.`, 'user');
  };

  const logout = () => {
    if (currentUser) {
      addLog(currentUser.name, currentUser.role, 'خروج از سامانه', `کاربر ${currentUser.name} از سیستم خارج شد.`, 'user');
    }
    setCurrentUser(null);
  };

  const switchDemoUser = (userId: string) => {
    const found = users.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
      if (found.role === 'admin') {
        setActiveTab('admin');
      } else {
        setActiveTab('collaboration');
      }
      addLog(found.name, found.role, 'تغییر کاربر نمونه', `ورود به حساب ${found.name}`, 'user');
    }
  };

  const updateUserProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => (u.id === currentUser.id ? updated : u)));
    addLog(currentUser.name, currentUser.role, 'ویرایش پروفایل', 'پروفایل کاربر به‌روزرسانی شد.', 'user');
  };

  // Collaboration requests
  const submitCollaborationRequest = (groupId: string, pitch: string) => {
    if (!currentUser) {
      return { success: false, message: 'لطفاً ابتدا وارد حساب کاربری خود شوید.' };
    }
    if (currentUser.isBanned) {
      return { success: false, message: 'حساب کاربری شما مسدود شده است.' };
    }

    const group = groups.find(g => g.id === groupId);
    if (!group) return { success: false, message: 'گروه یافت نشد.' };

    // Check if user already submitted for this group
    const existing = requests.find(r => r.userId === currentUser.id && r.groupId === groupId && r.status !== 'rejected');
    if (existing) {
      if (existing.status === 'pending') {
        return { success: false, message: 'شما قبلاً درخواست همکاری برای این گروه ارسال کرده‌اید و در انتظار بررسی است.' };
      }
      if (existing.status === 'approved') {
        return { success: false, message: 'درخواست همکاری شما برای این گروه قبلاً تأیید شده است!' };
      }
    }

    const now = new Date();
    const formattedDate = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} - ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newRequest: CollaborationRequest = {
      id: 'req-' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      groupId: group.id,
      groupName: group.name,
      pitch,
      status: 'pending',
      submittedAt: formattedDate
    };

    setRequests(prev => [newRequest, ...prev]);
    triggerConfetti();
    addLog(currentUser.name, currentUser.role, 'ثبت درخواست همکاری', `درخواست برای «${group.name}» ثبت گردید.`, 'request');

    return { success: true, message: 'درخواست همکاری شما با موفقیت برای مدیر ارشد ارسال شد!' };
  };

  const reviewCollaborationRequest = (requestId: string, status: RequestStatus, adminNote: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;

    let targetReq: CollaborationRequest | undefined;
    setRequests(prev =>
      prev.map(r => {
        if (r.id === requestId) {
          targetReq = r;
          const now = new Date();
          const formattedDate = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} - ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
          return {
            ...r,
            status,
            adminNote,
            reviewedAt: formattedDate
          };
        }
        return r;
      })
    );

    if (targetReq) {
      if (status === 'approved') {
        // Increment group member count
        setGroups(prev =>
          prev.map(g => (g.id === targetReq?.groupId ? { ...g, memberCount: g.memberCount + 1 } : g))
        );
      }
      const actionText = status === 'approved' ? 'تأیید درخواست همکاری' : 'رد درخواست همکاری';
      addLog(
        currentUser.name,
        currentUser.role,
        actionText,
        `درخواست ${targetReq.userName} برای گروه «${targetReq.groupName}» ${status === 'approved' ? 'تأیید' : 'رد'} شد.`,
        'request'
      );
    }
  };

  // Helper check if group is approved for current user
  const isGroupApprovedForUser = (groupId: string): boolean => {
    if (!currentUser) return false;
    // Admin has access to all
    if (currentUser.role === 'admin') return true;
    return requests.some(r => r.userId === currentUser.id && r.groupId === groupId && r.status === 'approved');
  };

  // Project Proposals
  const submitProjectProposal = (
    groupId: string,
    title: string,
    summary: string,
    objectives: string,
    durationMonths: number
  ) => {
    if (!currentUser) {
      return { success: false, message: 'لطفاً وارد شوید.' };
    }

    // Check if approved for group or admin
    if (!isGroupApprovedForUser(groupId)) {
      return { success: false, message: 'شما ابتدا باید عضو تأیید شده این گروه پژوهشی باشید تا بتوانید پیشنهاد پروژه ارسال کنید.' };
    }

    const group = groups.find(g => g.id === groupId);
    if (!group) return { success: false, message: 'گروه یافت نشد.' };

    const now = new Date();
    const formattedDate = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} - ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newProposal: ProjectProposal = {
      id: 'prop-' + Date.now(),
      userId: currentUser.id,
      userName: currentUser.name,
      groupId: group.id,
      groupName: group.name,
      title,
      summary,
      objectives,
      durationMonths,
      status: 'pending',
      submittedAt: formattedDate,
      likeCount: 0
    };

    setProposals(prev => [newProposal, ...prev]);
    triggerConfetti();
    addLog(currentUser.name, currentUser.role, 'ارسال پیشنهاد پروژه', `پیشنهاد پروژه «${title}» برای گروه «${group.name}» ارسال شد.`, 'proposal');

    return { success: true, message: 'پیشنهاد پروژه با موفقیت ارسال شد و در صف بررسی مدیر ارشد قرار گرفت.' };
  };

  const reviewProjectProposal = (proposalId: string, status: ProposalStatus, adminFeedback: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;

    let targetProp: ProjectProposal | undefined;
    setProposals(prev =>
      prev.map(p => {
        if (p.id === proposalId) {
          targetProp = p;
          return {
            ...p,
            status,
            adminFeedback
          };
        }
        return p;
      })
    );

    if (targetProp && status === 'approved') {
      setGroups(prev =>
        prev.map(g => (g.id === targetProp?.groupId ? { ...g, activeProjectsCount: g.activeProjectsCount + 1 } : g))
      );
    }

    if (targetProp) {
      addLog(
        currentUser.name,
        currentUser.role,
        'بررسی پیشنهاد پروژه',
        `پروژه «${targetProp.title}» تغییر وضعیت یافت به: ${status}`,
        'proposal'
      );
    }
  };

  const toggleProposalLike = (proposalId: string) => {
    setProposals(prev =>
      prev.map(p => (p.id === proposalId ? { ...p, likeCount: (p.likeCount || 0) + 1 } : p))
    );
  };

  // User Management
  const toggleUserBan = (userId: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const newBannedState = !u.isBanned;
          addLog(
            currentUser.name,
            currentUser.role,
            newBannedState ? 'مسدودسازی کاربر' : 'رفع مسدودی کاربر',
            `کاربر ${u.name} (${u.email}) ${newBannedState ? 'مسدود شد' : 'رفع مسدودی شد'}.`,
            'user'
          );
          return { ...u, isBanned: newBannedState };
        }
        return u;
      })
    );
  };

  const changeUserRole = (userId: string, newRole: UserRole) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          addLog(
            currentUser.name,
            currentUser.role,
            'تغییر نقش کاربر',
            `نقش کاربر ${u.name} به ${newRole === 'admin' ? 'مدیر ارشد' : 'دانش‌آموز'} تغییر یافت.`,
            'user'
          );
          return { ...u, role: newRole };
        }
        return u;
      })
    );
  };

  const addAnnouncement = (title: string, content: string, category: Announcement['category'], isImportant: boolean) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    const newAnn: Announcement = {
      id: 'ann-' + Date.now(),
      title,
      content,
      category,
      author: currentUser.name,
      date: new Date().toLocaleDateString('fa-IR'),
      isImportant
    };
    setAnnouncements(prev => [newAnn, ...prev]);
    triggerConfetti();
    addLog(currentUser.name, currentUser.role, 'انتشار اطلاعیه', `اطلاعیه «${title}» در بخش ${category} منتشر شد.`, 'announcement');
  };

  const deleteAnnouncement = (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    deleteFromSupabase('announcements', id);
    addLog(currentUser.name, currentUser.role, 'حذف اطلاعیه', `اطلاعیه با کد ${id} حذف شد.`, 'announcement');
  };

  const addResearchGroup = (groupData: Omit<ResearchGroup, 'id' | 'memberCount' | 'activeProjectsCount'>) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    const newGroup: ResearchGroup = {
      ...groupData,
      id: 'group-' + Date.now(),
      memberCount: 1,
      activeProjectsCount: 0
    };
    setGroups(prev => [...prev, newGroup]);
    triggerConfetti();
    addLog(currentUser.name, currentUser.role, 'ایجاد گروه پژوهشی جدید', `گروه «${newGroup.name}» ایجاد شد.`, 'group');
  };

  const deleteResearchGroup = (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setGroups(prev => prev.filter(g => g.id !== id));
    deleteFromSupabase('groups', id);
    addLog(currentUser.name, currentUser.role, 'حذف گروه پژوهشی', `گروه پژوهشی با کد ${id} حذف شد.`, 'group');
  };

  const deleteCollaborationRequest = (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setRequests(prev => prev.filter(r => r.id !== id));
    deleteFromSupabase('requests', id, 'collaboration_requests');
    addLog(currentUser.name, currentUser.role, 'حذف درخواست همکاری', `درخواست همکاری ${id} حذف گردید.`, 'request');
  };

  const deleteProjectProposal = (id: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setProposals(prev => prev.filter(p => p.id !== id));
    deleteFromSupabase('projects', id, 'project_proposals');
    addLog(currentUser.name, currentUser.role, 'حذف پیشنهاد پروژه', `پیشنهاد پروژه ${id} حذف گردید.`, 'proposal');
  };

  const updateGroupInfo = (groupId: string, description: string) => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setGroups(prev =>
      prev.map(g => (g.id === groupId ? { ...g, description } : g))
    );
    addLog(currentUser.name, currentUser.role, 'ویرایش گروه پژوهشی', `توضیحات گروه به‌روزرسانی گردید.`, 'group');
  };

  // Compute dynamic stats for groups based on actual requests and proposals
  const computedGroups = groups.map(g => {
    const approvedMembers = requests.filter(r => r.groupId === g.id && r.status === 'approved').length;
    const activeProjects = proposals.filter(p => p.groupId === g.id && p.status !== 'rejected').length;
    return {
      ...g,
      memberCount: approvedMembers + 1, // 1 lead + approved members
      activeProjectsCount: activeProjects
    };
  });

  return (
    <AppContext.Provider
      value={{
        currentUser,
        theme,
        groups: computedGroups,
        requests,
        proposals,
        users,
        announcements,
        logs,
        activeTab,
        isSupabaseConnected,
        setActiveTab,
        toggleTheme,
        login,
        loginByName,
        signup,
        logout,
        switchDemoUser,
        updateUserProfile,
        submitCollaborationRequest,
        reviewCollaborationRequest,
        submitProjectProposal,
        reviewProjectProposal,
        toggleProposalLike,
        toggleUserBan,
        changeUserRole,
        addAnnouncement,
        deleteAnnouncement,
        addResearchGroup,
        deleteResearchGroup,
        deleteCollaborationRequest,
        deleteProjectProposal,
        updateGroupInfo,
        isGroupApprovedForUser,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
