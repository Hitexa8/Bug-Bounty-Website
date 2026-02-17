import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

// Auth Provider
import { AuthProvider } from './context/AuthContext';

// Layouts
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';

// Pages
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import BugsPage from './pages/BugsPage';
import BugDetailPage from './pages/BugDetailPage';
import SubmissionsPage from './pages/SubmissionsPage';
import RewardsPage from './pages/RewardsPage';
import ProfilePage from './pages/ProfilePage';
import ReportBugPage from './pages/ReportBugPage';
import AuthPage from './pages/AuthPage';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />

        {/* Protected routes (for now, accessible) */}
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <DashboardPage />
                </main>
              </div>
            </>
          }
        />

        <Route
          path="/bugs"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <BugsPage />
                </main>
              </div>
            </>
          }
        />

        <Route
          path="/bugs/:id"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <BugDetailPage />
                </main>
              </div>
            </>
          }
        />

        <Route
          path="/submissions"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <SubmissionsPage />
                </main>
              </div>
            </>
          }
        />

        <Route
          path="/rewards"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <RewardsPage />
                </main>
              </div>
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <ProfilePage />
                </main>
              </div>
            </>
          }
        />

        <Route
          path="/report-bug"
          element={
            <>
              <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
              <div className="flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                <main className="flex-1 ml-0 lg:ml-64">
                  <ReportBugPage />
                </main>
              </div>
            </>
          }
        />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
