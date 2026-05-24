import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Service, Job, Bid, Chat, Notification, AppState } from '../types';
import {
  INITIAL_USERS,
  INITIAL_SERVICES,
  INITIAL_JOBS,
  INITIAL_BIDS,
  INITIAL_CHATS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

const STORAGE_KEYS = {
  USERS: '@AM Work_users',
  SERVICES: '@AM Work_services',
  JOBS: '@AM Work_jobs',
  BIDS: '@AM Work_bids',
  CHATS: '@AM Work_chats',
  NOTIFICATIONS: '@AM Work_notifications',
  CURRENT_USER: '@AM Work_current_user',
  INITIALIZED: '@AM Work_initialized',
};

interface AppContextType extends AppState {
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  register: (userData: Partial<User>) => Promise<{ success: boolean; message: string }>;
  updateUser: (user: User) => Promise<void>;
  addService: (service: Omit<Service, 'id' | 'createdAt' | 'rating' | 'reviewCount' | 'orders'>) => Promise<void>;
  updateService: (service: Service) => Promise<void>;
  deleteService: (serviceId: string) => Promise<void>;
  addJob: (job: Omit<Job, 'id' | 'createdAt' | 'bidsCount'>) => Promise<void>;
  updateJobStatus: (jobId: string, status: Job['status']) => Promise<void>;
  submitBid: (bid: Omit<Bid, 'id' | 'createdAt' | 'status'>) => Promise<{ success: boolean; message: string }>;
  updateBidStatus: (bidId: string, status: Bid['status']) => Promise<void>;
  sendMessage: (chatId: string | null, recipientId: string, text: string) => Promise<void>;
  markNotificationsRead: (userId: string) => Promise<void>;
  addNotification: (notif: Omit<Notification, 'id' | 'createdAt'>) => Promise<void>;
  getServicesForFreelancer: (freelancerId: string) => Service[];
  getJobsForEmployer: (employerId: string) => Job[];
  getBidsForJob: (jobId: string) => Bid[];
  getBidsForFreelancer: (freelancerId: string) => Bid[];
  getChatsForUser: (userId: string) => Chat[];
  getNotificationsForUser: (userId: string) => Notification[];
  getUnreadNotifCount: (userId: string) => number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      const initialized = await AsyncStorage.getItem(STORAGE_KEYS.INITIALIZED);

      if (!initialized) {
        await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
        await AsyncStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(INITIAL_SERVICES));
        await AsyncStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(INITIAL_JOBS));
        await AsyncStorage.setItem(STORAGE_KEYS.BIDS, JSON.stringify(INITIAL_BIDS));
        await AsyncStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(INITIAL_CHATS));
        await AsyncStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
        await AsyncStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
      }

      const [usersData, servicesData, jobsData, bidsData, chatsData, notifsData, currentUserData] =
        await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.USERS),
          AsyncStorage.getItem(STORAGE_KEYS.SERVICES),
          AsyncStorage.getItem(STORAGE_KEYS.JOBS),
          AsyncStorage.getItem(STORAGE_KEYS.BIDS),
          AsyncStorage.getItem(STORAGE_KEYS.CHATS),
          AsyncStorage.getItem(STORAGE_KEYS.NOTIFICATIONS),
          AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER),
        ]);

      if (usersData) setUsers(JSON.parse(usersData));
      if (servicesData) setServices(JSON.parse(servicesData));
      if (jobsData) setJobs(JSON.parse(jobsData));
      if (bidsData) setBids(JSON.parse(bidsData));
      if (chatsData) setChats(JSON.parse(chatsData));
      if (notifsData) setNotifications(JSON.parse(notifsData));
      if (currentUserData) setCurrentUser(JSON.parse(currentUserData));
    } catch (e) {
      console.error('Init error:', e);
    } finally {
      setIsLoading(false);
    }
  };

  const persist = async (key: string, data: any) => {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  };

  const login = async (email: string, password: string) => {
    const storedUsers: User[] = JSON.parse((await AsyncStorage.getItem(STORAGE_KEYS.USERS)) || '[]');
    const user = storedUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) return { success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
    setCurrentUser(user);
    await persist(STORAGE_KEYS.CURRENT_USER, user);
    return { success: true, message: 'مرحباً بك!' };
  };

  const logout = async () => {
    setCurrentUser(null);
    await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  };

  const register = async (userData: Partial<User>) => {
    const storedUsers: User[] = JSON.parse((await AsyncStorage.getItem(STORAGE_KEYS.USERS)) || '[]');
    if (storedUsers.find((u) => u.email.toLowerCase() === userData.email?.toLowerCase())) {
      return { success: false, message: 'البريد الإلكتروني مستخدم مسبقاً' };
    }
    const newUser: User = {
      id: `u${Date.now()}`,
      name: userData.name || '',
      email: userData.email || '',
      password: userData.password || '',
      role: userData.role || 'freelancer',
      avatar: userData.name ? userData.name.charAt(0) : 'م',
      bio: '',
      location: userData.location || 'الجزائر',
      skills: [],
      rating: 0,
      reviewCount: 0,
      joinDate: new Date().toISOString().split('T')[0],
      balance: 0,
      completedProjects: 0,
      phone: userData.phone || '',
    };
    const updatedUsers = [...storedUsers, newUser];
    setUsers(updatedUsers);
    setCurrentUser(newUser);
    await persist(STORAGE_KEYS.USERS, updatedUsers);
    await persist(STORAGE_KEYS.CURRENT_USER, newUser);
    return { success: true, message: 'تم إنشاء الحساب بنجاح!' };
  };

  const updateUser = async (user: User) => {
    const updated = users.map((u) => (u.id === user.id ? user : u));
    setUsers(updated);
    setCurrentUser(user);
    await persist(STORAGE_KEYS.USERS, updated);
    await persist(STORAGE_KEYS.CURRENT_USER, user);
  };

  const addService = async (serviceData: Omit<Service, 'id' | 'createdAt' | 'rating' | 'reviewCount' | 'orders'>) => {
    const newService: Service = {
      ...serviceData,
      id: `s${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      rating: 0,
      reviewCount: 0,
      orders: 0,
    };
    const updated = [...services, newService];
    setServices(updated);
    await persist(STORAGE_KEYS.SERVICES, updated);
  };

  const updateService = async (service: Service) => {
    const updated = services.map((s) => (s.id === service.id ? service : s));
    setServices(updated);
    await persist(STORAGE_KEYS.SERVICES, updated);
  };

  const deleteService = async (serviceId: string) => {
    const updated = services.filter((s) => s.id !== serviceId);
    setServices(updated);
    await persist(STORAGE_KEYS.SERVICES, updated);
  };

  const addJob = async (jobData: Omit<Job, 'id' | 'createdAt' | 'bidsCount'>) => {
    const newJob: Job = {
      ...jobData,
      id: `j${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      bidsCount: 0,
    };
    const updated = [...jobs, newJob];
    setJobs(updated);
    await persist(STORAGE_KEYS.JOBS, updated);
  };

  const updateJobStatus = async (jobId: string, status: Job['status']) => {
    const updated = jobs.map((j) => (j.id === jobId ? { ...j, status } : j));
    setJobs(updated);
    await persist(STORAGE_KEYS.JOBS, updated);
  };

  const submitBid = async (bidData: Omit<Bid, 'id' | 'createdAt' | 'status'>) => {
    const existing = bids.find((b) => b.jobId === bidData.jobId && b.freelancerId === bidData.freelancerId);
    if (existing) return { success: false, message: 'لقد قدمت عرضاً على هذا المشروع مسبقاً' };

    const newBid: Bid = {
      ...bidData,
      id: `b${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    const updatedBids = [...bids, newBid];
    setBids(updatedBids);
    await persist(STORAGE_KEYS.BIDS, updatedBids);

    const updatedJobs = jobs.map((j) =>
      j.id === bidData.jobId ? { ...j, bidsCount: j.bidsCount + 1 } : j
    );
    setJobs(updatedJobs);
    await persist(STORAGE_KEYS.JOBS, updatedJobs);

    const job = jobs.find((j) => j.id === bidData.jobId);
    if (job) {
      await addNotification({
        userId: job.employerId,
        type: 'bid',
        title: 'عرض سعر جديد',
        message: `${bidData.freelancerName} قدّم عرضاً على مشروع "${bidData.jobTitle}" بقيمة ${bidData.amount.toLocaleString()} دج`,
        read: false,
        relatedId: bidData.jobId,
      });
    }
    return { success: true, message: 'تم إرسال عرضك بنجاح!' };
  };

  const updateBidStatus = async (bidId: string, status: Bid['status']) => {
    const updated = bids.map((b) => (b.id === bidId ? { ...b, status } : b));
    setBids(updated);
    await persist(STORAGE_KEYS.BIDS, updated);

    const bid = bids.find((b) => b.id === bidId);
    if (bid && status === 'accepted') {
      await addNotification({
        userId: bid.freelancerId,
        type: 'accepted',
        title: 'مبروك! تم قبول عرضك',
        message: `تهانينا! تم قبول عرضك على مشروع "${bid.jobTitle}"`,
        read: false,
        relatedId: bid.jobId,
      });
    }
  };

  const sendMessage = async (chatId: string | null, recipientId: string, text: string) => {
    if (!currentUser) return;
    const newMsg = {
      id: `m${Date.now()}`,
      senderId: currentUser.id,
      text,
      timestamp: new Date().toISOString(),
      read: false,
    };

    if (chatId) {
      const updated = chats.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          messages: [...c.messages, newMsg],
          lastMessage: text,
          lastMessageTime: newMsg.timestamp,
          unreadCount: c.unreadCount + 1,
        };
      });
      setChats(updated);
      await persist(STORAGE_KEYS.CHATS, updated);
    } else {
      const recipient = users.find((u) => u.id === recipientId);
      const newChat: Chat = {
        id: `c${Date.now()}`,
        participants: [currentUser.id, recipientId],
        participantNames: {
          [currentUser.id]: currentUser.name,
          [recipientId]: recipient?.name || '',
        },
        participantAvatars: {
          [currentUser.id]: currentUser.avatar,
          [recipientId]: recipient?.avatar || '',
        },
        messages: [newMsg],
        lastMessage: text,
        lastMessageTime: newMsg.timestamp,
        unreadCount: 1,
      };
      const updated = [...chats, newChat];
      setChats(updated);
      await persist(STORAGE_KEYS.CHATS, updated);
    }
  };

  const markNotificationsRead = async (userId: string) => {
    const updated = notifications.map((n) => (n.userId === userId ? { ...n, read: true } : n));
    setNotifications(updated);
    await persist(STORAGE_KEYS.NOTIFICATIONS, updated);
  };

  const addNotification = async (notifData: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotif: Notification = {
      ...notifData,
      id: `n${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newNotif, ...notifications];
    setNotifications(updated);
    await persist(STORAGE_KEYS.NOTIFICATIONS, updated);
  };

  const getServicesForFreelancer = useCallback(
    (freelancerId: string) => services.filter((s) => s.freelancerId === freelancerId),
    [services]
  );

  const getJobsForEmployer = useCallback(
    (employerId: string) => jobs.filter((j) => j.employerId === employerId),
    [jobs]
  );

  const getBidsForJob = useCallback(
    (jobId: string) => bids.filter((b) => b.jobId === jobId),
    [bids]
  );

  const getBidsForFreelancer = useCallback(
    (freelancerId: string) => bids.filter((b) => b.freelancerId === freelancerId),
    [bids]
  );

  const getChatsForUser = useCallback(
    (userId: string) => chats.filter((c) => c.participants.includes(userId)),
    [chats]
  );

  const getNotificationsForUser = useCallback(
    (userId: string) => notifications.filter((n) => n.userId === userId),
    [notifications]
  );

  const getUnreadNotifCount = useCallback(
    (userId: string) => notifications.filter((n) => n.userId === userId && !n.read).length,
    [notifications]
  );

  return (
    <AppContext.Provider
      value={{
        isLoading,
        currentUser,
        users,
        services,
        jobs,
        bids,
        chats,
        notifications,
        login,
        logout,
        register,
        updateUser,
        addService,
        updateService,
        deleteService,
        addJob,
        updateJobStatus,
        submitBid,
        updateBidStatus,
        sendMessage,
        markNotificationsRead,
        addNotification,
        getServicesForFreelancer,
        getJobsForEmployer,
        getBidsForJob,
        getBidsForFreelancer,
        getChatsForUser,
        getNotificationsForUser,
        getUnreadNotifCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
