import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { CollaborationPage } from './components/CollaborationPage';
import { ProjectProposalsView } from './components/ProjectProposalsView';
import { AnnouncementsView } from './components/AnnouncementsView';
import { AdminDashboard } from './components/AdminDashboard';
import { ProfileView } from './components/ProfileView';
import { SecretAdminLogin } from './components/SecretAdminLogin';
import { Footer } from './components/Footer';

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isSecretAdminPath, setIsSecretAdminPath] = useState(false);
  const [secretAdminAuthenticated, setSecretAdminAuthenticated] = useState(false);

  useEffect(() => {
    const checkSecretRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.includes('/admin_sibak/12') || hash.includes('admin_sibak/12')) {
        setIsSecretAdminPath(true);
      } else {
        setIsSecretAdminPath(false);
      }
    };

    checkSecretRoute();
    window.addEventListener('popstate', checkSecretRoute);
    window.addEventListener('hashchange', checkSecretRoute);
    return () => {
      window.removeEventListener('popstate', checkSecretRoute);
      window.removeEventListener('hashchange', checkSecretRoute);
    };
  }, []);

  const handleSecretSuccess = () => {
    setSecretAdminAuthenticated(true);
    setActiveTab('admin');
  };

  const handleBackToApp = () => {
    setIsSecretAdminPath(false);
    window.history.pushState({}, '', '/');
    setActiveTab('collaboration');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans relative overflow-x-hidden">
      {/* Background Glow Blobs */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 dark:bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Navigation Bar (hidden in secret login view to maintain secrecy) */}
      {!isSecretAdminPath && <Navbar onOpenAuth={() => setAuthModalOpen(true)} />}

      {/* Primary Container View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        {isSecretAdminPath ? (
          secretAdminAuthenticated ? (
            <AdminDashboard />
          ) : (
            <SecretAdminLogin
              onSuccess={handleSecretSuccess}
              onBackToApp={handleBackToApp}
            />
          )
        ) : (
          <>
            {activeTab === 'collaboration' && (
              <CollaborationPage onOpenAuth={() => setAuthModalOpen(true)} />
            )}
            {activeTab === 'proposals' && <ProjectProposalsView />}
            {activeTab === 'announcements' && <AnnouncementsView />}
            {activeTab === 'admin' && <AdminDashboard />}
            {activeTab === 'profile' && <ProfileView />}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
