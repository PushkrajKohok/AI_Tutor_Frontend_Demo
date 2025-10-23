import { UserProfile, Message, Session } from '../types';

const STORAGE_KEYS = {
  USER_PROFILE: 'ai-tutor-user-profile',
  MESSAGES: 'ai-tutor-messages',
  SESSIONS: 'ai-tutor-sessions',
  CURRENT_SUBJECT: 'ai-tutor-current-subject',
  CURRENT_TAB: 'ai-tutor-current-tab'
};

export const localStorageUtils = {
  // Save user profile
  saveUserProfile: (profile: UserProfile): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (error) {
      console.warn('Failed to save user profile to localStorage:', error);
    }
  },

  // Load user profile
  loadUserProfile: (): UserProfile | null => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.warn('Failed to load user profile from localStorage:', error);
      return null;
    }
  },

  // Save messages
  saveMessages: (messages: Message[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messages));
    } catch (error) {
      console.warn('Failed to save messages to localStorage:', error);
    }
  },

  // Load messages
  loadMessages: (): Message[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.MESSAGES);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('Failed to load messages from localStorage:', error);
      return [];
    }
  },

  // Save sessions
  saveSessions: (sessions: Session[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    } catch (error) {
      console.warn('Failed to save sessions to localStorage:', error);
    }
  },

  // Load sessions
  loadSessions: (): Session[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('Failed to load sessions from localStorage:', error);
      return [];
    }
  },

  // Save current subject
  saveCurrentSubject: (subject: string): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_SUBJECT, subject);
    } catch (error) {
      console.warn('Failed to save current subject to localStorage:', error);
    }
  },

  // Load current subject
  loadCurrentSubject: (): string => {
    try {
      return localStorage.getItem(STORAGE_KEYS.CURRENT_SUBJECT) || 'mathematics';
    } catch (error) {
      console.warn('Failed to load current subject from localStorage:', error);
      return 'mathematics';
    }
  },

  // Save current tab
  saveCurrentTab: (tab: string): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_TAB, tab);
    } catch (error) {
      console.warn('Failed to save current tab to localStorage:', error);
    }
  },

  // Load current tab
  loadCurrentTab: (): string => {
    try {
      return localStorage.getItem(STORAGE_KEYS.CURRENT_TAB) || 'chat';
    } catch (error) {
      console.warn('Failed to load current tab from localStorage:', error);
      return 'chat';
    }
  },

  // Clear all data
  clearAllData: (): void => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }
};

export default localStorageUtils;
