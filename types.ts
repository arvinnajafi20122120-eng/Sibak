export type UserRole = 'student' | 'admin';

export type RequestStatus = 'pending' | 'approved' | 'rejected';

export type ProposalStatus = 'pending' | 'approved' | 'rejected' | 'needs_revision';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  bio?: string;
  isBanned: boolean;
  createdAt: string;
}

export interface ResearchGroup {
  id: string;
  name: string;
  category: string;
  description: string;
  leadName: string;
  avatar: string;
  bgGradient: string;
  accentColor: string;
  memberCount: number;
  activeProjectsCount: number;
  tags: string[];
  iconName: string;
}

export interface CollaborationRequest {
  id: string;
  userId: string;
  userName: string;
  groupId: string;
  groupName: string;
  pitch: string;
  status: RequestStatus;
  adminNote?: string;
  submittedAt: string;
  reviewedAt?: string;
}

export interface ProjectProposal {
  id: string;
  userId: string;
  userName: string;
  groupId: string;
  groupName: string;
  title: string;
  summary: string;
  objectives: string;
  durationMonths: number;
  status: ProposalStatus;
  adminFeedback?: string;
  submittedAt: string;
  likeCount?: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'عمومی' | 'شیمی پژوهان' | 'فارسی‌یار' | 'ریبیولوژی کبیر';
  author: string;
  date: string;
  isImportant?: boolean;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  details: string;
  type: 'request' | 'proposal' | 'user' | 'group' | 'announcement';
}
