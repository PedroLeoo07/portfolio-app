import AsyncStorage from '@react-native-async-storage/async-storage';
import DatabaseService from './DatabaseService';

class AnalyticsService {
  static async trackScreenView(screenName) {
    try {
      const timestamp = new Date().toISOString();
      const event = {
        type: 'screen_view',
        screen: screenName,
        timestamp,
      };

      // Armazenar evento localmente
      await this.storeEvent(event);
      
      // Incrementar contador de visitas da tela
      await this.incrementScreenCounter(screenName);
      
      console.log(`📊 Analytics: ${screenName} viewed at ${timestamp}`);
    } catch (error) {
      console.log('Analytics error:', error);
    }
  }

  static async trackButtonPress(buttonName, screenName) {
    try {
      const timestamp = new Date().toISOString();
      const event = {
        type: 'button_press',
        button: buttonName,
        screen: screenName,
        timestamp,
      };

      await this.storeEvent(event);
      console.log(`📊 Analytics: ${buttonName} pressed on ${screenName}`);
    } catch (error) {
      console.log('Analytics error:', error);
    }
  }

  static async trackThemeChange(newTheme) {
    try {
      const event = {
        type: 'theme_change',
        theme: newTheme,
        timestamp: new Date().toISOString(),
      };

      await this.storeEvent(event);
      console.log(`📊 Analytics: Theme changed to ${newTheme}`);
    } catch (error) {
      console.log('Analytics error:', error);
    }
  }

  static async trackLanguageChange(newLanguage) {
    try {
      const event = {
        type: 'language_change',
        language: newLanguage,
        timestamp: new Date().toISOString(),
      };

      await this.storeEvent(event);
      console.log(`📊 Analytics: Language changed to ${newLanguage}`);
    } catch (error) {
      console.log('Analytics error:', error);
    }
  }

  static async storeEvent(event) {
    try {
      // Usar SQLite primeiro
      await DatabaseService.initialize();
      await DatabaseService.logEvent(event.type, event);
      
      // Manter compatibilidade com AsyncStorage
      const existingEvents = await AsyncStorage.getItem('analytics_events');
      const events = existingEvents ? JSON.parse(existingEvents) : [];
      
      events.push(event);
      
      // Manter apenas os últimos 1000 eventos
      if (events.length > 1000) {
        events.splice(0, events.length - 1000);
      }
      
      await AsyncStorage.setItem('analytics_events', JSON.stringify(events));
    } catch (error) {
      console.log('Error storing analytics event:', error);
    }
  }

  static async incrementScreenCounter(screenName) {
    try {
      const key = `screen_count_${screenName}`;
      const currentCount = await AsyncStorage.getItem(key);
      const newCount = currentCount ? parseInt(currentCount) + 1 : 1;
      await AsyncStorage.setItem(key, newCount.toString());
    } catch (error) {
      console.log('Error incrementing screen counter:', error);
    }
  }

  static async getScreenStats() {
    try {
      const screens = ['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact'];
      const stats = {};
      
      for (const screen of screens) {
        const count = await AsyncStorage.getItem(`screen_count_${screen}`);
        stats[screen] = count ? parseInt(count) : 0;
      }
      
      return stats;
    } catch (error) {
      console.log('Error getting screen stats:', error);
      return {};
    }
  }

  static async getUsageReport() {
    try {
      const events = await AsyncStorage.getItem('analytics_events');
      const screenStats = await this.getScreenStats();
      
      if (!events) return { screenStats, totalEvents: 0 };
      
      const parsedEvents = JSON.parse(events);
      
      return {
        screenStats,
        totalEvents: parsedEvents.length,
        lastActivity: parsedEvents[parsedEvents.length - 1]?.timestamp,
        buttonPresses: parsedEvents.filter(e => e.type === 'button_press').length,
        screenViews: parsedEvents.filter(e => e.type === 'screen_view').length,
      };
    } catch (error) {
      console.log('Error getting usage report:', error);
      return {};
    }
  }

  // Método genérico para rastrear eventos
  static async trackEvent(eventName, eventData = {}) {
    try {
      const timestamp = new Date().toISOString();
      const event = {
        type: 'custom_event',
        event_name: eventName,
        event_data: eventData,
        timestamp,
      };

      await this.storeEvent(event);
      console.log(`📊 Analytics: ${eventName} tracked with data:`, eventData);
    } catch (error) {
      console.log('Analytics error:', error);
    }
  }
}

export default AnalyticsService;
