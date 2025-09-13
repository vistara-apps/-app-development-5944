import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Learning from './pages/Learning';
import Projects from './pages/Projects';
import Security from './pages/Security';
import Onboarding from './pages/Onboarding';
import { UserProvider } from './contexts/UserContext';

function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    const onboarded = localStorage.getItem('cryptosynth_onboarded');
    setIsOnboarded(!!onboarded);
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('cryptosynth_onboarded', 'true');
    setIsOnboarded(true);
  };

  return (
    <UserProvider>
      <div className="min-h-screen gradient-bg">
        {!isOnboarded ? (
          <Onboarding onComplete={handleOnboardingComplete} />
        ) : (
          <>
            <Header />
            <main className="container mx-auto max-w-6xl px-4 md:px-6 py-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/learning" element={<Learning />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/security" element={<Security />} />
              </Routes>
            </main>
          </>
        )}
      </div>
    </UserProvider>
  );
}

export default App;