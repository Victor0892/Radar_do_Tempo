// src/services/notificationService.js
import * as Notifications from 'expo-notifications';

// Configurar notificações
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const scheduleWeatherNotification = async (title, body, triggerInHours = 1) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `🌤️ ${title}`,
      body: body,
      sound: 'default',
    },
    trigger: {
      hour: new Date().getHours() + triggerInHours,
      minute: 0,
      repeats: false,
    },
  });
};

export const scheduleDailyWeather = async (cityName) => {
  // Notificação diária às 7h da manhã
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `🌅 Previsão do Dia - ${cityName}`,
      body: 'Veja como estará o clima hoje!',
      sound: 'default',
    },
    trigger: {
      hour: 7,
      minute: 0,
      repeats: true,
    },
  });
};

export const requestNotificationPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};