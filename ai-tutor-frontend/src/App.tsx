import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Navigation from './components/Navigation';
import ChatInterface from './pages/ChatInterface';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import SessionHistory from './pages/SessionHistory';

const AppContent: React.FC = () => {
  const { state } = useAppContext();

  const renderCurrentTab = () => {
    switch (state.currentTab) {
      case 'chat':
        return <ChatInterface />;
      case 'dashboard':
        return <Dashboard />;
      case 'profile':
        return <Profile />;
      case 'history':
        return <SessionHistory />;
      default:
        return <ChatInterface />;
    }
  };

  return (
    <div className="App h-screen flex flex-col">
      <Navigation />
      <main className="flex-1 overflow-hidden">
        {renderCurrentTab()}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
