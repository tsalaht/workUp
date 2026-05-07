export type UserRole = 'employer' | 'freelancer';
export type JobStatus = 'open' | 'in_progress' | 'closed';
export type BidStatus = 'pending' | 'accepted' | 'rejected';
export type BudgetType = 'fixed' | 'hourly';
export type SkillLevel = 'beginner' | 'intermediate' | 'expert';
export type NotifType = 'bid' | 'message' | 'accepted' | 'rejected' | 'payment' | 'review';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar: string;
  bio: string;
  location: string;
  skills: string[];
  rating: number;
  reviewCount: number;
  joinDate: string;
  balance: number;
  completedProjects: number;
  phone: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  deliveryDays: number;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  coverColor: string;
  createdAt: string;
  isActive: boolean;
  orders: number;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  budgetType: BudgetType;
  deadline: string;
  employerId: string;
  employerName: string;
  employerAvatar: string;
  skills: string[];
  status: JobStatus;
  createdAt: string;
  bidsCount: number;
  level: SkillLevel;
}

export interface Bid {
  id: string;
  jobId: string;
  jobTitle: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar: string;
  freelancerRating: number;
  amount: number;
  deliveryDays: number;
  coverLetter: string;
  status: BidStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Chat {
  id: string;
  participants: string[];
  participantNames: Record<string, string>;
  participantAvatars: Record<string, string>;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: NotifType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  relatedId?: string;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  services: Service[];
  jobs: Job[];
  bids: Bid[];
  chats: Chat[];
  notifications: Notification[];
}
