import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, UserProfile, Message, Session, Subject } from '../types';
import { localStorageUtils } from '../utils/localStorage';
import mockSubjects from '../data/mockSubjects.json';
import mockResponses from '../data/mockResponses.json';

// Initial state
const initialState: AppState = {
  currentSubject: 'mathematics',
  messages: [],
  userProfile: {
    name: '',
    email: '',
    grade: '',
    preferences: {
      theme: 'light',
      notifications: true
    }
  },
  sessions: [],
  subjects: mockSubjects as Subject[],
  currentTab: 'chat'
};

// Action types
type AppAction =
  | { type: 'SET_CURRENT_SUBJECT'; payload: string }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_MESSAGES'; payload: Message[] }
  | { type: 'UPDATE_USER_PROFILE'; payload: UserProfile }
  | { type: 'ADD_SESSION'; payload: Session }
  | { type: 'SET_SESSIONS'; payload: Session[] }
  | { type: 'SET_CURRENT_TAB'; payload: string }
  | { type: 'LOAD_DATA' };

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_CURRENT_SUBJECT':
      localStorageUtils.saveCurrentSubject(action.payload);
      return { ...state, currentSubject: action.payload };
    
    case 'ADD_MESSAGE':
      const newMessages = [...state.messages, action.payload];
      localStorageUtils.saveMessages(newMessages);
      return { ...state, messages: newMessages };
    
    case 'SET_MESSAGES':
      localStorageUtils.saveMessages(action.payload);
      return { ...state, messages: action.payload };
    
    case 'UPDATE_USER_PROFILE':
      localStorageUtils.saveUserProfile(action.payload);
      return { ...state, userProfile: action.payload };
    
    case 'ADD_SESSION':
      const newSessions = [...state.sessions, action.payload];
      localStorageUtils.saveSessions(newSessions);
      return { ...state, sessions: newSessions };
    
    case 'SET_SESSIONS':
      localStorageUtils.saveSessions(action.payload);
      return { ...state, sessions: action.payload };
    
    case 'SET_CURRENT_TAB':
      localStorageUtils.saveCurrentTab(action.payload);
      return { ...state, currentTab: action.payload };
    
    case 'LOAD_DATA':
      return {
        ...state,
        currentSubject: localStorageUtils.loadCurrentSubject(),
        messages: localStorageUtils.loadMessages(),
        userProfile: localStorageUtils.loadUserProfile() || state.userProfile,
        sessions: localStorageUtils.loadSessions(),
        currentTab: localStorageUtils.loadCurrentTab()
      };
    
    default:
      return state;
  }
};

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  generateAIResponse: (userMessage: string, subject: string) => string;
  createSession: (title: string, subject: string, messages: Message[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    dispatch({ type: 'LOAD_DATA' });
  }, []);

  // Generate AI response based on subject and user message
  const generateAIResponse = (userMessage: string, subject: string): string => {
    const responses = mockResponses[subject as keyof typeof mockResponses];
    if (!responses) {
      return "I'd be happy to help you with that! Could you provide more details about what you'd like to learn?";
    }

    const topics = Object.keys(responses);
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    const topicResponses = responses[randomTopic as keyof typeof responses];
    
    if (Array.isArray(topicResponses)) {
      return topicResponses[Math.floor(Math.random() * (topicResponses as string[]).length)];
    }
    
    return "Let me help you understand this concept better. Could you be more specific about what you'd like to know?";
  };

  // Create a new session
  const createSession = (title: string, subject: string, messages: Message[]) => {
    const newSession: Session = {
      id: Date.now().toString(),
      title,
      subject,
      messages: [...messages],
      createdAt: new Date(),
      duration: 0 // Could be calculated based on message timestamps
    };
    dispatch({ type: 'ADD_SESSION', payload: newSession });
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    generateAIResponse,
    createSession
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

// Hook to use context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
