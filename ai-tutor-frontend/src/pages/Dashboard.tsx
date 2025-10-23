import React from 'react';
import { useAppContext } from '../context/AppContext';
import ProgressChart from '../components/ProgressChart';
import { ProgressData } from '../types';

const Dashboard: React.FC = () => {
  const { state } = useAppContext();

  // Generate mock progress data based on current state
  const generateProgressData = (): ProgressData[] => {
    return state.subjects.map(subject => {
      const subjectMessages = state.messages.filter(msg => msg.subject === subject.id);
      const completedTopics = Math.min(subjectMessages.length, subject.topics.length);
      const score = Math.min(95, Math.max(60, completedTopics * 15 + Math.random() * 20));
      
      return {
        subject: subject.name,
        completedTopics,
        totalTopics: subject.topics.length,
        score: Math.round(score),
        lastStudied: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) // Random date within last week
      };
    });
  };

  const progressData = generateProgressData();
  
  // Calculate overall statistics
  const totalTopics = state.subjects.reduce((sum, subject) => sum + subject.topics.length, 0);
  const completedTopics = progressData.reduce((sum, data) => sum + data.completedTopics, 0);
  const averageScore = progressData.length > 0 
    ? Math.round(progressData.reduce((sum, data) => sum + data.score, 0) / progressData.length)
    : 0;
  const totalSessions = state.sessions.length;
  const totalMessages = state.messages.length;

  const stats = [
    {
      title: 'Topics Completed',
      value: completedTopics,
      total: totalTopics,
      icon: '📚',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Average Score',
      value: averageScore,
      suffix: '%',
      icon: '📈',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Study Sessions',
      value: totalSessions,
      icon: '🕒',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Messages Exchanged',
      value: totalMessages,
      icon: '💬',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Dashboard</h1>
          <p className="text-gray-600">Track your progress and performance across all subjects</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center">
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <span className={`text-2xl ${stat.color}`}>{stat.icon}</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                      {stat.suffix || ''}
                      {stat.total && (
                        <span className="text-sm font-normal text-gray-500">
                          {' '}/ {stat.total}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ProgressChart
            progressData={progressData}
            chartType="line"
            title="Score Progress by Subject"
          />
          <ProgressChart
            progressData={progressData}
            chartType="bar"
            title="Topics Completed by Subject"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProgressChart
            progressData={progressData}
            chartType="pie"
            title="Subject Distribution"
          />

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {state.sessions.slice(-3).map((session) => (
                <div key={session.id} className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-600">📚</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {session.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      {session.messages.length} messages • {new Date(session.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              {state.sessions.length === 0 && (
                <p className="text-gray-500 text-center py-4">
                  No recent activity. Start a conversation to see your progress here!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
