import { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context';
import SplashScreen from './components/SplashScreen';
import Onboarding from './components/Onboarding';
import BottomNav from './components/BottomNav';
import Toast from './components/Toast';
import Dashboard from './views/Dashboard';
import NotesList from './views/NotesList';
import NoteEditor from './views/NoteEditor';
import Analytics from './views/Analytics';
import Settings from './views/Settings';
import SearchView from './views/SearchView';
import { View } from './types';

function AppInner() {
  const { state, toastMessage } = useApp();
  const { settings } = state;
  const { theme } = settings;
  const isDark = theme === 'dark' || theme === 'amoled';
  const isAmoled = theme === 'amoled';

  const [showSplash, setShowSplash] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('lumen_onboarded');
  });
  const [view, setView] = useState<View>('dashboard');
  const [subjectFilter, setSubjectFilter] = useState<string | undefined>();
  const [editNoteId, setEditNoteId] = useState<string | undefined>();
  const [editSubjectId, setEditSubjectId] = useState<string | undefined>();

  // Keyboard shortcuts
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setView('search');
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Apply theme class to body
  useEffect(() => {
    document.body.style.background = isAmoled ? '#000000' : isDark ? '#0f0f16' : '#f8f9ff';
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  }, [theme]);

  function handleNavigate(v: View, subjectId?: string, noteId?: string) {
    if (v === 'editor') {
      setEditSubjectId(subjectId);
      setEditNoteId(noteId);
    } else if (v === 'notes') {
      setSubjectFilter(subjectId);
    }
    setView(v);
  }

  const bg = isAmoled ? '#000000' : isDark ? '#0f0f16' : '#f8f9ff';

  return (
    <>
      {showSplash && (
        <SplashScreen
          appName={settings.appName}
          appLogo={settings.appLogo}
          onComplete={() => setShowSplash(false)}
        />
      )}

      {!showSplash && showOnboarding && (
        <Onboarding
          onComplete={() => {
            localStorage.setItem('lumen_onboarded', '1');
            setShowOnboarding(false);
          }}
        />
      )}

      <div
        className="fixed inset-0 flex flex-col overflow-hidden"
        style={{
          background: bg,
          opacity: showSplash ? 0 : 1,
          transition: 'opacity 0.3s ease 0.2s',
        }}
      >
        {/* Safe area top spacer */}
        <div style={{ height: 'env(safe-area-inset-top)', background: bg, flexShrink: 0 }} />

        {/* Main content */}
        <div className="flex-1 overflow-hidden relative">
          {view === 'dashboard' && (
            <div className="absolute inset-0 animate-fade-in">
              <Dashboard onNavigate={handleNavigate} />
            </div>
          )}
          {view === 'notes' && (
            <div className="absolute inset-0 animate-fade-in">
              <NotesList onNavigate={handleNavigate} subjectFilter={subjectFilter} />
            </div>
          )}
          {view === 'editor' && (
            <div className="absolute inset-0 animate-slide-left">
              <NoteEditor
                onNavigate={handleNavigate}
                subjectId={editSubjectId}
                noteId={editNoteId}
              />
            </div>
          )}
          {view === 'analytics' && (
            <div className="absolute inset-0 animate-fade-in">
              <Analytics />
            </div>
          )}
          {view === 'settings' && (
            <div className="absolute inset-0 animate-fade-in">
              <Settings />
            </div>
          )}
          {view === 'search' && (
            <div className="absolute inset-0 animate-fade-in">
              <SearchView onNavigate={handleNavigate} />
            </div>
          )}
        </div>

        {/* Bottom Nav (hide in editor) */}
        {view !== 'editor' && (
          <BottomNav view={view} onNavigate={(v) => handleNavigate(v)} />
        )}
      </div>

      {/* Toast */}
      <Toast message={toastMessage} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
