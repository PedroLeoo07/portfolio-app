import AsyncStorage from '@react-native-async-storage/async-storage';
import DatabaseService from './DatabaseService';

// Sistema global de notificações de conquistas
let achievementNotificationCallback = null;

export const setAchievementNotificationCallback = (callback) => {
  achievementNotificationCallback = callback;
};

// Lazy loading para evitar dependências circulares
let NotificationService, FeedbackService;

const loadServices = async () => {
  if (!NotificationService) {
    try {
      const { default: NS } = await import('./NotificationService');
      const { default: FS } = await import('./FeedbackService');
      NotificationService = NS;
      FeedbackService = FS;
    } catch (error) {
      console.log('Error loading services:', error);
    }
  }
};

class AchievementService {
  static achievements = {
    first_visit: {
      id: 'first_visit',
      title: '👋 Primeira Visita',
      description: 'Bem-vindo ao meu portfólio!',
      icon: '🎉',
      unlocked: false,
    },
    explorer: {
      id: 'explorer',
      title: '🗺️ Explorador',
      description: 'Visitou todas as seções do app',
      icon: '🧭',
      unlocked: false,
    },
    social_butterfly: {
      id: 'social_butterfly',
      title: '🦋 Social Butterfly',
      description: 'Clicou em 3 links sociais diferentes',
      icon: '📱',
      unlocked: false,
    },
    theme_switcher: {
      id: 'theme_switcher',
      title: '🌓 Mudança de Estilo',
      description: 'Alternou entre tema claro e escuro',
      icon: '🎨',
      unlocked: false,
    },
    polyglot: {
      id: 'polyglot',
      title: '🌍 Poliglota',
      description: 'Testou ambos os idiomas',
      icon: '🗣️',
      unlocked: false,
    },
    skill_seeker: {
      id: 'skill_seeker',
      title: '💪 Caçador de Skills',
      description: 'Passou 30 segundos na seção Skills',
      icon: '🎯',
      unlocked: false,
    },
    project_viewer: {
      id: 'project_viewer',
      title: '👀 Observador de Projetos',
      description: 'Visualizou a seção de projetos',
      icon: '🚀',
      unlocked: false,
    },
    contact_initiator: {
      id: 'contact_initiator',
      title: '📞 Primeiro Contato',
      description: 'Enviou uma mensagem de contato',
      icon: '💬',
      unlocked: false,
    },
    power_user: {
      id: 'power_user',
      title: '⚡ Usuário Power',
      description: 'Utilizou o app por mais de 5 minutos',
      icon: '🔥',
      unlocked: false,
    },
    cv_downloader: {
      id: 'cv_downloader',
      title: '📄 Recrutador',
      description: 'Baixou o currículo',
      icon: '💼',
      unlocked: false,
    },
  };

  static async initializeAchievements() {
    try {
      const stored = await AsyncStorage.getItem('achievements');
      if (!stored) {
        await AsyncStorage.setItem('achievements', JSON.stringify(this.achievements));
        await this.unlockAchievement('first_visit');
      }
    } catch (error) {
      console.log('Error initializing achievements:', error);
    }
  }

  static async unlockAchievement(achievementId) {
    try {
      // Inicializar banco de dados
      await DatabaseService.initialize();
      
      // Tentar desbloquear no SQLite primeiro
      const unlocked = await DatabaseService.unlockAchievement(achievementId);
      
      if (unlocked) {
        // Sincronizar com AsyncStorage para compatibilidade
        const stored = await AsyncStorage.getItem('achievements');
        const achievements = stored ? JSON.parse(stored) : this.achievements;
        
        if (achievements[achievementId]) {
          achievements[achievementId].unlocked = true;
          achievements[achievementId].unlockedAt = new Date().toISOString();
          await AsyncStorage.setItem('achievements', JSON.stringify(achievements));
        }
        
        // Carregar serviços se necessário
        await loadServices();
        
        // Feedback visual e sonoro
        if (FeedbackService) {
          try {
            await FeedbackService.playHapticFeedback('success');
            await FeedbackService.playSuccessSound();
          } catch (error) {
            console.log('Feedback service error:', error);
          }
        }
        
        // Buscar dados da conquista do SQLite
        const achievement = await DatabaseService.getAchievement(achievementId);
        
        // Notificação no app
        if (achievementNotificationCallback && achievement) {
          achievementNotificationCallback({
            id: achievement.achievement_id,
            title: achievement.title,
            description: achievement.description,
            icon: achievement.icon,
            unlocked: true
          });
        }
        
        // Notificação push (apenas se o app estiver em background)
        if (NotificationService && achievement) {
          try {
            await NotificationService.scheduleNotificationAsync({
              content: {
                title: `🏆 Conquista Desbloqueada!`,
                body: `${achievement.icon} ${achievement.title} - ${achievement.description}`,
                data: { type: 'achievement', achievementId },
              },
              trigger: { seconds: 1 },
            });
          } catch (error) {
            console.log('Notification service error:', error);
          }
        }

        console.log(`🏆 Achievement unlocked: ${achievementId}`);
        return true;
      }
      
      return false;
    } catch (error) {
      console.log('Error unlocking achievement:', error);
      return false;
    }
  }

  static async checkAchievement(achievementId) {
    try {
      await this.unlockAchievement(achievementId);
    } catch (error) {
      console.log('Error checking achievement:', error);
    }
  }

  static async checkExplorerAchievement(visitedScreens) {
    const requiredScreens = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact'];
    const hasVisitedAll = requiredScreens.every(screen => visitedScreens.includes(screen));
    
    if (hasVisitedAll) {
      await this.unlockAchievement('explorer');
    }
  }

  static async checkSocialButterflyAchievement(socialClicks) {
    if (socialClicks >= 3) {
      await this.unlockAchievement('social_butterfly');
    }
  }

  static async checkThemeSwitcherAchievement(themeChanges) {
    if (themeChanges >= 2) {
      await this.unlockAchievement('theme_switcher');
    }
  }

  static async checkPolyglotAchievement(languageChanges) {
    if (languageChanges >= 2) {
      await this.unlockAchievement('polyglot');
    }
  }

  static async checkTimeBasedAchievements(timeSpent, screenTime) {
    // Power User - 5 minutos total
    if (timeSpent > 300000) { // 5 minutos em ms
      await this.unlockAchievement('power_user');
    }
    
    // Skill Seeker - 30 segundos na tela Skills
    if (screenTime.Skills > 30000) { // 30 segundos em ms
      await this.unlockAchievement('skill_seeker');
    }
  }

  static async getUnlockedAchievements() {
    try {
      const stored = await AsyncStorage.getItem('achievements');
      const achievements = stored ? JSON.parse(stored) : this.achievements;
      
      return Object.values(achievements).filter(achievement => achievement.unlocked);
    } catch (error) {
      console.log('Error getting unlocked achievements:', error);
      return [];
    }
  }

  static async getAchievementProgress() {
    try {
      // Usar SQLite primeiro, fallback para AsyncStorage
      await DatabaseService.initialize();
      const progress = await DatabaseService.getAchievementProgress();
      
      if (progress.achievements.length > 0) {
        return progress;
      }
      
      // Fallback para AsyncStorage (para compatibilidade)
      const stored = await AsyncStorage.getItem('achievements');
      const achievements = stored ? JSON.parse(stored) : this.achievements;
      
      const total = Object.keys(achievements).length;
      const unlocked = Object.values(achievements).filter(a => a.unlocked).length;
      
      return {
        total,
        unlocked,
        percentage: Math.round((unlocked / total) * 100),
        achievements: Object.values(achievements),
      };
    } catch (error) {
      console.log('Error getting achievement progress:', error);
      return { total: 0, unlocked: 0, percentage: 0, achievements: [] };
    }
  }
}

export default AchievementService;
