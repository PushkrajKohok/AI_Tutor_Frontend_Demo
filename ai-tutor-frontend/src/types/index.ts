export interface UserProfile {
  name: string;
  email: string;
  grade: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  subject: string;
}

export interface Session {
  id: string;
  title: string;
  subject: string;
  messages: Message[];
  createdAt: Date;
  duration: number;
}

export interface ProgressData {
  subject: string;
  completedTopics: number;
  totalTopics: number;
  score: number;
  lastStudied: Date;
}

export interface Subject {
  id: string;
  name: string;
  topics: string[];
}

export interface AppState {
  currentSubject: string;
  messages: Message[];
  userProfile: UserProfile;
  sessions: Session[];
  subjects: Subject[];
  currentTab: string;
}
