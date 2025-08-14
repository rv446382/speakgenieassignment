import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Leaderboard from './pages/Leaderboard';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Dashboard from './pages/Dashboard';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const pages = {
    dashboard: <Dashboard />,
    leaderboard: <Leaderboard />,
    analytics: <Analytics />,
    settings: <Settings />
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex flex-col flex-1 overflow-hidden">
       
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          {pages[activePage]}
        </main>
      </div>
    </div>
  );
}

export default App;