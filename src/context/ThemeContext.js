import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Importar serviços (lazy loading para evitar dependências circulares)
let AnalyticsService, AchievementService, FeedbackService;

const loadServices = async () => {
  if (!AnalyticsService) {
    const { default: Analytics } = await import('../services/AnalyticsService');
    const { default: Achievement } = await import('../services/AchievementService');
    const { default: Feedback } = await import('../services/FeedbackService');
    AnalyticsService = Analytics;
    AchievementService = Achievement;
    FeedbackService = Feedback;
  }
};

const ThemeContext = createContext();

const lightTheme = {
  colors: {
    primary: '#667eea', // Gradient azul-roxo
    secondary: '#764ba2', // Roxo profundo
    accent: '#f093fb', // Rosa vibrante
    tertiary: '#4facfe', // Azul cyan
    background: '#ffffff',
    surface: '#f8fafc',
    card: '#ffffff',
    text: '#1a202c',
    textSecondary: '#4a5568',
    border: '#e2e8f0',
    success: '#48bb78',
    warning: '#ed8936',
    error: '#f56565',
    shadow: 'rgba(0,0,0,0.08)',
    gradient1: '#667eea',
    gradient2: '#764ba2',
    gradient3: '#f093fb',
    neon: '#00f5ff',
  },
  isDark: false,
};

const darkTheme = {
  colors: {
    primary: '#9f7aea', // Roxo neon
    secondary: '#667eea', // Azul vibrante
    accent: '#f093fb', // Rosa neon
    tertiary: '#4facfe', // Cyan brilhante
    background: '#0d1117',
    surface: '#161b22',
    card: '#21262d',
    text: '#f0f6fc',
    textSecondary: '#8b949e',
    border: '#30363d',
    success: '#238636',
    warning: '#d29922',
    error: '#da3633',
    shadow: 'rgba(0,0,0,0.4)',
    gradient1: '#9f7aea',
    gradient2: '#667eea',
    gradient3: '#f093fb',
    neon: '#00f5ff',
    shadow: 'rgba(0,0,0,0.3)',
    gradient1: '#818cf8',
    gradient2: '#a78bfa',
  },
  isDark: true,
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('portfolio-theme');
      if (savedTheme !== null) {
        setIsDark(savedTheme === 'dark');
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    try {
      await AsyncStorage.setItem('portfolio-theme', newTheme ? 'dark' : 'light');
      
      // Carregar serviços e rastrear mudança de tema
      await loadServices();
      if (AnalyticsService && AchievementService && FeedbackService) {
        AnalyticsService.trackEvent('theme_changed', { theme: newTheme ? 'dark' : 'light' });
        AchievementService.checkAchievement('theme_switcher');
        FeedbackService.impact('light');
      }
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
