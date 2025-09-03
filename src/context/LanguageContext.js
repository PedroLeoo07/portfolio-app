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

const LanguageContext = createContext();

const translations = {
  pt: {
    home: 'Início',
    about: 'Sobre',
    education: 'Educação',
    skills: 'Habilidades',
    projects: 'Projetos',
    contact: 'Contato',
    role: 'Desenvolvedor Full-Stack',
    intro: 'Profissional com experiência em desenvolvimento web completo, atuando tanto no front-end quanto no back-end. Utilizo tecnologias modernas como JavaScript, Node.js, React, Next.js e PostgreSQL para criar aplicações eficientes, seguras e escaláveis.',
    aboutMe: 'Sobre Mim',
    aboutText: 'Sou um desenvolvedor full stack com foco em criar soluções completas, escaláveis e de alta performance. Atuo no desenvolvimento de aplicações web utilizando tecnologias como JavaScript, Node.js, React, Next.js e bancos de dados relacionais e não relacionais.',
    myJourney: 'Minha Jornada',
    mySkills: 'Minhas Habilidades',
    recentProjects: 'Projetos Recentes',
    contactMe: 'Entre em Contato',
    sendMessage: 'Enviar Mensagem',
    name: 'Nome',
    email: 'Email',
    message: 'Mensagem',
    send: 'Enviar',
  },
  en: {
    home: 'Home',
    about: 'About',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
    role: 'Full-Stack Developer',
    intro: 'Professional with experience in full web development, working on both front-end and back-end. I use modern technologies such as JavaScript, Node.js, React, Next.js and PostgreSQL to build efficient, secure and scalable applications.',
    aboutMe: 'About Me',
    aboutText: 'I am a full stack developer focused on building complete, scalable and high-performance solutions. I work with technologies like JavaScript, Node.js, React, Next.js and relational and non-relational databases.',
    myJourney: 'My Journey',
    mySkills: 'My Skills',
    recentProjects: 'Recent Projects',
    contactMe: 'Contact Me',
    sendMessage: 'Send Message',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('pt');

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('portfolio-lang');
      if (savedLanguage !== null) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.log('Error loading language:', error);
    }
  };

  const changeLanguage = async (lang) => {
    setLanguage(lang);
    
    try {
      await AsyncStorage.setItem('portfolio-lang', lang);
      
      // Carregar serviços e rastrear mudança de idioma
      await loadServices();
      if (AnalyticsService && AchievementService && FeedbackService) {
        AnalyticsService.trackEvent('language_changed', { language: lang });
        AchievementService.checkAchievement('polyglot');
        FeedbackService.impact('light');
      }
    } catch (error) {
      console.log('Error saving language:', error);
    }
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
