import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import SessionCard from '../components/SessionCard';
import { Session } from '../types';

const SessionHistory: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  // Filter sessions based on search term and subject
  const filteredSessions = state.sessions.filter(session => {
    const matchesSearch = session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = filterSubject === 'all' || session.subject === filterSubject;
    return matchesSearch && matchesSubject;
  });

  const handleSessionSelect = (session: Session) => {
    setSelectedSession(session);
    // Switch to chat tab and load session messages
    dispatch({ type: 'SET_CURRENT_TAB', payload: 'chat' });
    dispatch({ type: 'SET_CURRENT_SUBJECT', payload: session.subject });
    dispatch({ type: 'SET_MESSAGES', payload: session.messages });
  };

  const handleSessionDelete = (sessionId: string) => {
    if (window.confirm('Are you sure you want to delete this session? This action cannot be undone.')) {
      const updatedSessions = state.sessions.filter(session => session.id !== sessionId);
      dispatch({ type: 'SET_SESSIONS', payload: updatedSessions });
      
      // If the deleted session was selected, clear selection
      if (selectedSession?.id === sessionId) {
        setSelectedSession(null);
      }
    }
  };

  const handleClearAllSessions = () => {
    if (window.confirm('Are you sure you want to delete all sessions? This action cannot be undone.')) {
      dispatch({ type: 'SET_SESSIONS', payload: [] });
      setSelectedSession(null);
    }
  };

  const getUniqueSubjects = () => {
    const subjectSet = new Set(state.sessions.map(session => session.subject));
    const subjects = Array.from(subjectSet);
    return subjects.map(subject => ({
      id: subject,
      name: state.subjects.find(s => s.id === subject)?.name || subject
    }));
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Session History</h1>
              <p className="text-gray-600">Review and manage your previous study sessions</p>
            </div>
            
            {state.sessions.length > 0 && (
              <button
                onClick={handleClearAllSessions}
                className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors duration-200"
              >
                <span className="mr-2">🗑️</span>
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search sessions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                />
              </div>
            </div>

            {/* Subject Filter */}
            <div className="sm:w-48">
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔽</span>
                <select
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none appearance-none"
                >
                  <option value="all">All Subjects</option>
                  {getUniqueSubjects().map(subject => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <span className="text-blue-600">🕒</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Sessions</p>
                <p className="text-2xl font-bold text-gray-900">{state.sessions.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <span className="text-green-600">📊</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Subjects Covered</p>
                <p className="text-2xl font-bold text-gray-900">{getUniqueSubjects().length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <span className="text-purple-600">🔍</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Filtered Results</p>
                <p className="text-2xl font-bold text-gray-900">{filteredSessions.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sessions List */}
        {filteredSessions.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
            <div className="text-center">
              <div className="text-gray-400 mb-4">
                <span className="text-6xl">🕒</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {state.sessions.length === 0 ? 'No sessions yet' : 'No sessions found'}
              </h3>
              <p className="text-gray-500 mb-6">
                {state.sessions.length === 0 
                  ? 'Start a conversation to create your first session!'
                  : 'Try adjusting your search or filter criteria.'
                }
              </p>
              {state.sessions.length === 0 && (
                <button
                  onClick={() => dispatch({ type: 'SET_CURRENT_TAB', payload: 'chat' })}
                  className="inline-flex items-center px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors duration-200"
                >
                  Start Chatting
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                onSelect={handleSessionSelect}
                onDelete={handleSessionDelete}
              />
            ))}
          </div>
        )}

        {/* Selected Session Details */}
        {selectedSession && (
          <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Session Details: {selectedSession.title}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Session Information</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="font-medium">Subject:</span> {state.subjects.find(s => s.id === selectedSession.subject)?.name}</p>
                  <p><span className="font-medium">Created:</span> {formatDate(selectedSession.createdAt)}</p>
                  <p><span className="font-medium">Messages:</span> {selectedSession.messages.length}</p>
                  <p><span className="font-medium">Duration:</span> {selectedSession.duration} minutes</p>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Recent Messages</h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {selectedSession.messages.slice(-3).map((message) => (
                    <p key={message.id} className="text-sm text-gray-600 truncate">
                      <span className="font-medium">{message.isUser ? 'You:' : 'AI:'}</span> {message.text}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SessionHistory;
