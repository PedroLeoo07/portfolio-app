import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';
import { Platform } from 'react-native';

class FeedbackService {
  // Método mais simples para uso geral
  static async impact(type = 'light') {
    try {
      if (Platform.OS === 'web') {
        // No web, usar vibração do navegador se disponível
        if (navigator.vibrate) {
          const duration = type === 'light' ? 10 : type === 'medium' ? 20 : 50;
          navigator.vibrate(duration);
        }
        return;
      }

      switch (type) {
        case 'light':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'heavy':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        default:
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    } catch (error) {
      console.log('Impact feedback error:', error);
    }
  }

  static async notification(type = 'success') {
    try {
      if (Platform.OS === 'web') {
        // No web, usar vibração do navegador se disponível
        if (navigator.vibrate) {
          const pattern = type === 'success' ? [100, 50, 100] : type === 'warning' ? [200] : [300];
          navigator.vibrate(pattern);
        }
        return;
      }

      switch (type) {
        case 'success':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'error':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
        default:
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.log('Notification feedback error:', error);
    }
  }

  static async playHapticFeedback(type = 'light') {
    try {
      if (Platform.OS === 'web') {
        return this.impact(type);
      }

      switch (type) {
        case 'light':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          break;
        case 'medium':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          break;
        case 'heavy':
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          break;
        case 'success':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          break;
        case 'warning':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          break;
        case 'error':
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          break;
        default:
          await Haptics.selectionAsync();
      }
    } catch (error) {
      console.log('Haptic feedback not available:', error);
    }
  }

  static async playButtonSound() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://www.soundjay.com/misc/sounds/button-click-01.mp3' },
        { shouldPlay: true, volume: 0.3 }
      );
      
      setTimeout(() => {
        sound.unloadAsync();
      }, 1000);
    } catch (error) {
      console.log('Audio feedback not available:', error);
    }
  }

  static async playSuccessSound() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: 'https://www.soundjay.com/misc/sounds/success.mp3' },
        { shouldPlay: true, volume: 0.5 }
      );
      
      setTimeout(() => {
        sound.unloadAsync();
      }, 2000);
    } catch (error) {
      console.log('Audio feedback not available:', error);
    }
  }
}

export default FeedbackService;
