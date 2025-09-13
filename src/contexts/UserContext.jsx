import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user_1',
    email: 'user@example.com',
    subscriptionTier: 'free', // free, basic, premium
    interests: [],
    progressData: {},
    watchlist: []
  });

  const [learningProgress, setLearningProgress] = useState([]);

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('cryptosynth_user');
    const savedProgress = localStorage.getItem('cryptosynth_progress');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedProgress) {
      setLearningProgress(JSON.parse(savedProgress));
    }
  }, []);

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('cryptosynth_user', JSON.stringify(updatedUser));
  };

  const markLessonComplete = (lessonId) => {
    const newProgress = {
      progressId: Date.now(),
      userId: user.userId,
      lessonId,
      completed: true,
      timestamp: new Date().toISOString()
    };
    
    const updatedProgress = [...learningProgress.filter(p => p.lessonId !== lessonId), newProgress];
    setLearningProgress(updatedProgress);
    localStorage.setItem('cryptosynth_progress', JSON.stringify(updatedProgress));
  };

  const addToWatchlist = (projectId) => {
    const updatedWatchlist = [...user.watchlist, {
      watchlistItemId: Date.now(),
      userId: user.userId,
      projectId,
      addedAt: new Date().toISOString()
    }];
    updateUser({ watchlist: updatedWatchlist });
  };

  const removeFromWatchlist = (projectId) => {
    const updatedWatchlist = user.watchlist.filter(item => item.projectId !== projectId);
    updateUser({ watchlist: updatedWatchlist });
  };

  const isLessonCompleted = (lessonId) => {
    return learningProgress.some(p => p.lessonId === lessonId && p.completed);
  };

  const isProjectWatched = (projectId) => {
    return user.watchlist.some(item => item.projectId === projectId);
  };

  const value = {
    user,
    updateUser,
    learningProgress,
    markLessonComplete,
    addToWatchlist,
    removeFromWatchlist,
    isLessonCompleted,
    isProjectWatched
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};