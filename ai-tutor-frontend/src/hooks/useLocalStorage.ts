import { useState, useEffect } from 'react';
import { localStorageUtils } from '../utils/localStorage';
import { UserProfile, Message, Session } from '../types';

export const useLocalStorage = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [currentSubject, setCurrentSubject] = useState<string>('mathematics');
  const [currentTab, setCurrentTab] = useState<string>('chat');

  // Load data from localStorage on mount
  useEffect(() => {
    const loadedProfile = localStorageUtils.loadUserProfile();
    const loadedMessages = localStorageUtils.loadMessages();
    const loadedSessions = localStorageUtils.loadSessions();
    const loadedSubject = localStorageUtils.loadCurrentSubject();
    const loadedTab = localStorageUtils.loadCurrentTab();

    if (loadedProfile) setUserProfile(loadedProfile);
    setMessages(loadedMessages);
    setSessions(loadedSessions);
    setCurrentSubject(loadedSubject);
    setCurrentTab(loadedTab);
  }, []);

  // Save user profile
  const saveUserProfile = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorageUtils.saveUserProfile(profile);
  };

  // Save messages
  const saveMessages = (newMessages: Message[]) => {
    setMessages(newMessages);
    localStorageUtils.saveMessages(newMessages);
  };

  // Add new message
  const addMessage = (message: Message) => {
    const newMessages = [...messages, message];
    saveMessages(newMessages);
  };

  // Save sessions
  const saveSessions = (newSessions: Session[]) => {
    setSessions(newSessions);
    localStorageUtils.saveSessions(newSessions);
  };

  // Add new arc
  const addSession = (session: Session) => {
    const newSessions = [...sessions, session];
    saveSessions(newSessions);
  };

  // Update current subject
  const updateCurrentSubject = (subject: string) => {
    setCurrentSubject(subject);
    localStorageUtils.saveCurrentSubject(subject);
  };

  // Update current tab
  const updateCurrentTab = (tab: string) => {
    setCurrentTab(tab);
    localStorageUtils.saveCurrentTab(tab);
  };

  // Clear all data
  const clearAllData = () => {
    setUserProfile(null);
    setMessages([]);
    setSessions([]);
    setCurrentSubject('mathematics');
    setCurrentTab('chat');
    localStorageUtils.clearAllData();
  };

  return {
    userProfile,
    messages,
    sessions,
    currentSubject,
    currentTab,
    saveUserProfile,
    saveMessages,
    addMessage,
    saveSessions,
    addSession,
    updateCurrentSubject,
    updateCurrentTab,
    clearAllData
  };
};

export default useLocalStorage;
