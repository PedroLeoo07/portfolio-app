import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Configuração das notificações
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

class NotificationService {
  static async registerForPushNotifications() {
    let token;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#667EEA',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      
      if (finalStatus !== 'granted') {
        alert('Falha ao obter permissão para notificações!');
        return;
      }
      
      token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log('Push Token:', token);
    } else {
      alert('Deve ser executado em um dispositivo físico para notificações push');
    }

    return token;
  }

  static async scheduleWelcomeNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🚀 Bem-vindo ao Portfolio!',
        body: 'Explore todas as funcionalidades incríveis do app!',
        data: { screen: 'Home' },
      },
      trigger: { seconds: 2 },
    });
  }

  static async scheduleDailyMotivation() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '💡 Inspiração Diária',
        body: 'Que tal conhecer um novo projeto hoje?',
        data: { screen: 'Projects' },
      },
      trigger: {
        hour: 9,
        minute: 0,
        repeats: true,
      },
    });
  }

  static async sendContactNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '📧 Mensagem Enviada!',
        body: 'Sua mensagem foi enviada com sucesso. Resposta em breve!',
        data: { screen: 'Contact' },
      },
      trigger: { seconds: 1 },
    });
  }
}

export default NotificationService;
