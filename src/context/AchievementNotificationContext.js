import React, { createContext, useContext, useState, useEffect } from 'react';
import AchievementToast from '../components/AchievementToast';
import { setAchievementNotificationCallback } from '../services/AchievementService';

const AchievementNotificationContext = createContext();

export const useAchievementNotification = () => {
  const context = useContext(AchievementNotificationContext);
  if (!context) {
    throw new Error('useAchievementNotification must be used within AchievementNotificationProvider');
  }
  return context;
};

export const AchievementNotificationProvider = ({ children }) => {
  const [achievement, setAchievement] = useState(null);
  const [visible, setVisible] = useState(false);
  const [queue, setQueue] = useState([]);

  const showAchievement = (achievementData) => {
    setQueue(prev => [...prev, achievementData]);
  };

  // Configurar callback do AchievementService
  useEffect(() => {
    setAchievementNotificationCallback(showAchievement);
  }, []);

  useEffect(() => {
    if (queue.length > 0 && !visible) {
      const nextAchievement = queue[0];
      setAchievement(nextAchievement);
      setVisible(true);
      setQueue(prev => prev.slice(1));
    }
  }, [queue, visible]);

  const hideAchievement = () => {
    setVisible(false);
    setTimeout(() => {
      setAchievement(null);
    }, 300);
  };

  return (
    <AchievementNotificationContext.Provider value={{ showAchievement }}>
      {children}
      <AchievementToast
        achievement={achievement}
        visible={visible}
        onHide={hideAchievement}
      />
    </AchievementNotificationContext.Provider>
  );
};

export default AchievementNotificationContext;
