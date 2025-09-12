import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DatabaseService from '../services/DatabaseService';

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
    
    // Account & Auth
    account: 'Conta',
    manageAccount: 'Gerencie as configurações da sua conta',
    loggedIn: 'Conectado',
    logout: 'Sair',
    confirmLogout: 'Confirmar Logout',
    logoutMessage: 'Tem certeza que deseja sair?',
    logoutError: 'Erro ao fazer logout. Tente novamente.',
    
    // Common
    save: 'Salvar',
    cancel: 'Cancelar',
    ok: 'OK',
    close: 'Fechar',
    loading: 'Carregando...',
    error: 'Erro',
    success: 'Sucesso',
    warning: 'Aviso',
    
    // Education data
    gameDesignCourse: 'Curso de Designer de Games',
    gameDesignDesc: 'Formação focada na criação de jogos 2D e 3D, com ênfase em programação, modelagem 3D, animações e uso de engines como Unity.',
    informaticsCourse: 'Curso de Informática',
    informaticsDesc: 'Curso voltado para o uso prático da tecnologia, com foco em informática básica, pacote Office, lógica de programação e fundamentos de design gráfico.',
    systemsDevelopment: 'Técnico em Análise e Desenvolvimento de Sistemas',
    systemsDesc: 'Formação técnica com foco em análise, desenvolvimento e manutenção de sistemas. Estudei lógica de programação, banco de dados, front-end, back-end e metodologias ágeis.',
    javascriptCourse: 'Curso de JavaScript',
    javascriptDesc: 'Curso focado no desenvolvimento web com JavaScript, abordando desde os fundamentos da linguagem até conceitos avançados como manipulação do DOM e APIs.',
    fullStackCourse: 'Curso de Desenvolvimento Full-Stack',
    fullStackDesc: 'Formação completa voltada para o desenvolvimento de aplicações web, abrangendo front-end e back-end com tecnologias modernas.',
    nodejsCourse: 'Curso de Node.js',
    nodejsDesc: 'Curso focado no desenvolvimento de aplicações back-end com Node.js. Aprendi a criar APIs RESTful, trabalhar com Express e bancos de dados.',
    
    // Projects data
    portfolioProject: 'Site pessoal responsivo com modo claro/escuro e seções animadas.',
    apiProject: 'API RESTful com autenticação JWT e banco relacional.',
    spaProject: 'Aplicação SPA com roteamento, contexto e consumo de API externa.',
    
    // Additional strings that might not be translated
    title: 'Título',
    description: 'Descrição',
    back: 'Voltar',
    next: 'Próximo',
    complete: 'Completo',
    incomplete: 'Incompleto',
    currently: 'atualmente',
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
    
    // Account & Auth
    account: 'Account',
    manageAccount: 'Manage your account settings',
    loggedIn: 'Logged in',
    logout: 'Logout',
    confirmLogout: 'Confirm Logout',
    logoutMessage: 'Are you sure you want to logout?',
    logoutError: 'Error logging out. Please try again.',
    
    // Common
    save: 'Save',
    cancel: 'Cancel',
    ok: 'OK',
    close: 'Close',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    
    // Education data
    gameDesignCourse: 'Game Designer Course',
    gameDesignDesc: 'Training focused on creating 2D and 3D games, with emphasis on programming, 3D modeling, animations and using engines like Unity.',
    informaticsCourse: 'Computer Science Course',
    informaticsDesc: 'Course focused on practical use of technology, with focus on basic computing, Office suite, programming logic and graphic design fundamentals.',
    systemsDevelopment: 'Systems Analysis and Development Technician',
    systemsDesc: 'Technical training focused on systems analysis, development and maintenance. I studied programming logic, databases, front-end, back-end and agile methodologies.',
    javascriptCourse: 'JavaScript Course',
    javascriptDesc: 'Course focused on web development with JavaScript, covering from language fundamentals to advanced concepts like DOM manipulation and APIs.',
    fullStackCourse: 'Full-Stack Development Course',
    fullStackDesc: 'Complete training focused on web application development, covering front-end and back-end with modern technologies.',
    nodejsCourse: 'Node.js Course',
    nodejsDesc: 'Course focused on back-end application development with Node.js. I learned to create RESTful APIs, work with Express and databases.',
    
    // Projects data
    portfolioProject: 'Responsive personal website with light/dark mode and animated sections.',
    apiProject: 'RESTful API with JWT authentication and relational database.',
    spaProject: 'SPA application with routing, context and external API consumption.',
    
    // Additional strings that might not be translated
    title: 'Title',
    description: 'Description',
    back: 'Back',
    next: 'Next',
    complete: 'Complete',
    incomplete: 'Incomplete',
    currently: 'currently',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('pt');

  useEffect(() => {
    initializeLanguage();
  }, []);

  const initializeLanguage = async () => {
    try {
      // Inicializar banco de dados (caso ainda não tenha sido)
      await DatabaseService.initialize();
      
      // Carregar idioma do banco de dados
      const savedLanguage = await DatabaseService.getSetting('language', 'pt');
      setLanguage(savedLanguage);
      
      console.log('✅ Idioma carregado do banco:', savedLanguage);
    } catch (error) {
      console.log('❌ Erro ao carregar idioma do banco, usando AsyncStorage:', error);
      // Fallback para AsyncStorage se houver erro
      try {
        const fallbackLanguage = await AsyncStorage.getItem('portfolio-lang');
        if (fallbackLanguage !== null) {
          setLanguage(fallbackLanguage);
        }
      } catch (fallbackError) {
        console.log('Erro no fallback:', fallbackError);
      }
    }
  };

  const changeLanguage = async (lang) => {
    setLanguage(lang);
    
    try {
      // Salvar no banco de dados SQLite
      await DatabaseService.setSetting('language', lang, 'localization');
      
      // Também manter no AsyncStorage como backup
      await AsyncStorage.setItem('portfolio-lang', lang);
      
      // Registrar evento de analytics
      await DatabaseService.logEvent('language_changed', { 
        language: lang,
        previous_language: language,
        timestamp: new Date().toISOString()
      });
      
      // Desbloquear conquista de poliglota
      const achievement = await DatabaseService.getAchievement('polyglot');
      if (achievement && !achievement.unlocked) {
        await DatabaseService.unlockAchievement('polyglot');
        console.log('🏆 Conquista desbloqueada: Poliglota');
      }
      
      // Carregar serviços para feedback háptico
      await loadServices();
      if (FeedbackService) {
        FeedbackService.impact('light');
      }
      
      console.log('✅ Idioma salvo no banco:', lang);
    } catch (error) {
      console.log('❌ Erro ao salvar idioma:', error);
      // Fallback para AsyncStorage
      try {
        await AsyncStorage.setItem('portfolio-lang', lang);
      } catch (fallbackError) {
        console.log('Erro no fallback:', fallbackError);
      }
    }
  };

  const t = (key) => {
    const translation = translations[language] && translations[language][key];
    return translation || key;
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
