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
    primary: '#DC143C', // Vermelho profissional (Crimson)
    secondary: '#B22222', // Vermelho escuro (FireBrick)
    accent: '#FF4500', // Vermelho laranja para destaques
    tertiary: '#8B0000', // Vermelho muito escuro
    background: '#FFFFFF', // Branco puro
    surface: '#F8F9FA', // Cinza muito claro
    card: '#FFFFFF', // Branco para cards
    text: '#212529', // Cinza escuro para texto
    textSecondary: '#6C757D', // Cinza médio para texto secundário
    border: '#DEE2E6', // Cinza claro para bordas
    success: '#28A745', // Verde para sucesso
    warning: '#FFC107', // Amarelo para aviso
    error: '#DC3545', // Vermelho para erro
    shadow: 'rgba(0, 0, 0, 0.1)', // Sombra sutil
    gradient1: '#DC143C',
    gradient2: '#FF6B6B',
    gradient3: '#FF4500',
    neon: '#DC143C',
  },
  isDark: false,
};

const darkTheme = {
  colors: {
    primary: '#DC143C', // Vermelho profissional (Crimson)
    secondary: '#B22222', // Vermelho escuro (FireBrick)
    accent: '#FF4500', // Vermelho laranja para destaques
    tertiary: '#8B0000', // Vermelho muito escuro
    background: '#000000', // Preto puro
    surface: '#0A0A0A', // Preto suave
    card: '#111111', // Cinza muito escuro
    text: '#FFFFFF', // Branco puro
    textSecondary: '#CCCCCC', // Cinza claro
    border: '#222222', // Cinza escuro para bordas
    success: '#32CD32', // Verde limão
    warning: '#FFD700', // Dourado
    error: '#FF0000', // Vermelho puro
    shadow: 'rgba(220, 20, 60, 0.4)', // Sombra vermelha mais intensa
    gradient1: '#DC143C',
    gradient2: '#8B0000',
    gradient3: '#FF4500',
    neon: '#DC143C',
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
