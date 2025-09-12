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
    // Navegação
    home: 'Início',
    about: 'Sobre',
    education: 'Educação',
    skills: 'Habilidades',
    projects: 'Projetos',
    contact: 'Contato',
    settings: 'Configurações',
    achievements: 'Conquistas',
    portfolio: 'Portfólio',
    
    // Home Screen
    role: 'Desenvolvedor Full-Stack',
    intro: 'Profissional com experiência em desenvolvimento web completo, atuando tanto no front-end quanto no back-end. Utilizo tecnologias modernas como JavaScript, Node.js, React, Next.js e PostgreSQL para criar aplicações eficientes, seguras e escaláveis.',
    interactivePortfolio: '✨ Portfólio Interativo',
    downloadCurriculumPT: '📄 Baixar Currículo (PT)',
    downloadResumeEN: '🌐 Download Resume (EN)',
    socialNetworks: '🌐 Redes Sociais',
    
    // About Screen
    aboutMe: 'Sobre Mim',
    aboutText: 'Sou um desenvolvedor full stack com foco em criar soluções completas, escaláveis e de alta performance. Atuo no desenvolvimento de aplicações web utilizando tecnologias como JavaScript, Node.js, React, Next.js e bancos de dados relacionais e não relacionais.',
    myJourney: 'Minha Jornada',
    
    // Skills Screen
    mySkills: 'Minhas Habilidades',
    development: '💻 Desenvolvimento',
    methodologies: '📋 Metodologias',
    designUiUx: '🎨 Design & UI/UX',
    
    // Projects Screen
    recentProjects: 'Projetos Recentes',
    viewProject: 'Ver Projeto',
    technologies: 'Tecnologias',
    
    // Contact Screen
    contactMe: 'Entre em Contato',
    sendMessage: 'Enviar Mensagem',
    name: 'Nome',
    email: 'Email',
    message: 'Mensagem',
    send: 'Enviar',
    phone: 'Telefone',
    address: 'Endereço',
    
    // Settings Screen
    settingsTitle: '⚙️ Configurações',
    theme: 'Tema',
    language: 'Idioma',
    notifications: 'Notificações',
    darkMode: 'Modo Escuro',
    lightMode: 'Modo Claro',
    portuguese: 'Português',
    english: 'Inglês',
    version: 'Versão',
    about_app: 'Sobre o App',
    privacy: 'Privacidade',
    terms: 'Termos de Uso',
    
    // Achievements Screen
    achievementsTitle: '🏆 Conquistas',
    unlocked: 'Desbloqueado',
    locked: 'Bloqueado',
    progress: 'Progresso',
    
    // Education Screen
    educationTitle: '🎓 Educação',
    currentEducation: 'Formação Atual',
    courses: 'Cursos',
    certifications: 'Certificações',
    
    // Navigation Labels
    tabHome: 'Início',
    tabAbout: 'Sobre',
    tabEducation: 'Educação',
    tabSkills: 'Habilidades',
    tabProjects: 'Projetos',
    tabContact: 'Contato',
    
    // Common
    save: 'Salvar',
    cancel: 'Cancelar',
    ok: 'OK',
    close: 'Fechar',
    loading: 'Carregando...',
    error: 'Erro',
    success: 'Sucesso',
    warning: 'Aviso',
    
    // Additional strings that might not be translated
    title: 'Título',
    description: 'Descrição',
    back: 'Voltar',
    next: 'Próximo',
    complete: 'Completo',
    incomplete: 'Incompleto',
  },
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
    settings: 'Settings',
    achievements: 'Achievements',
    portfolio: 'Portfolio',
    
    // Home Screen
    role: 'Full-Stack Developer',
    intro: 'Professional with experience in full web development, working on both front-end and back-end. I use modern technologies such as JavaScript, Node.js, React, Next.js and PostgreSQL to build efficient, secure and scalable applications.',
    interactivePortfolio: '✨ Interactive Portfolio',
    downloadCurriculumPT: '📄 Download Curriculum (PT)',
    downloadResumeEN: '🌐 Download Resume (EN)',
    socialNetworks: '🌐 Social Networks',
    
    // About Screen
    aboutMe: 'About Me',
    aboutText: 'I am a full stack developer focused on building complete, scalable and high-performance solutions. I work with technologies like JavaScript, Node.js, React, Next.js and relational and non-relational databases.',
    myJourney: 'My Journey',
    
    // Skills Screen
    mySkills: 'My Skills',
    development: '💻 Development',
    methodologies: '📋 Methodologies',
    designUiUx: '🎨 Design & UI/UX',
    
    // Projects Screen
    recentProjects: 'Recent Projects',
    viewProject: 'View Project',
    technologies: 'Technologies',
    
    // Contact Screen
    contactMe: 'Contact Me',
    sendMessage: 'Send Message',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    phone: 'Phone',
    address: 'Address',
    
    // Settings Screen
    settingsTitle: '⚙️ Settings',
    theme: 'Theme',
    language: 'Language',
    notifications: 'Notifications',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    portuguese: 'Portuguese',
    english: 'English',
    version: 'Version',
    about_app: 'About App',
    privacy: 'Privacy',
    terms: 'Terms of Use',
    
    // Achievements Screen
    achievementsTitle: '🏆 Achievements',
    unlocked: 'Unlocked',
    locked: 'Locked',
    progress: 'Progress',
    
    // Education Screen
    educationTitle: '🎓 Education',
    currentEducation: 'Current Education',
    courses: 'Courses',
    certifications: 'Certifications',
    
    // Navigation Labels
    tabHome: 'Home',
    tabAbout: 'About',
    tabEducation: 'Education',
    tabSkills: 'Skills',
    tabProjects: 'Projects',
    tabContact: 'Contact',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    ok: 'OK',
    close: 'Close',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    
    // Additional strings that might not be translated
    title: 'Title',
    description: 'Description',
    back: 'Back',
    next: 'Next',
    complete: 'Complete',
    incomplete: 'Incomplete',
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
