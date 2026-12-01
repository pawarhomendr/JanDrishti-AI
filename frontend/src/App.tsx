import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardPage } from './pages/DashboardPage';
import { ExplorerPage } from './pages/ExplorerPage';
import { RootCausePage } from './pages/RootCausePage';
import { GeographicPage } from './pages/GeographicPage';
import { ActionsPage } from './pages/ActionsPage';
import { TrackerPage } from './pages/TrackerPage';
import { AssistantPage } from './pages/AssistantPage';
import { ReportsPage } from './pages/ReportsPage';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const titles: Record<string, string> = {
    dashboard: 'Executive Intelligence Dashboard',
    explorer: 'CM Helpline Grievance Explorer',
    rootcause: 'Root-Cause Intelligence & Systemic Clusters',
    geo: 'Madhya Pradesh Geographic Intelligence',
    actions: 'Preventive Action Center',
    tracker: 'Intervention Progress & Outcome Tracker',
    assistant: 'AI Governance Natural-Language Assistant',
    reports: 'Executive Reports & Insights Center'
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardPage />;
      case 'explorer': return <ExplorerPage />;
      case 'rootcause': return <RootCausePage />;
      case 'geo': return <GeographicPage />;
      case 'actions': return <ActionsPage />;
      case 'tracker': return <TrackerPage />;
      case 'assistant': return <AssistantPage />;
      case 'reports': return <ReportsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F7FA] font-sans overflow-hidden text-slate-800">
      <nav aria-label="Main Navigation">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </nav>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header title={titles[activeTab] || 'JanDrishti AI'} />
        <main className="flex-1 overflow-y-auto p-6 focus:outline-none" tabIndex={-1} aria-label="Main Content Area">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
