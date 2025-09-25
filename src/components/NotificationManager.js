// src/components/NotificationManager.js
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { requestNotificationPermissions, scheduleDailyWeather } from '../services/notificationService';

const NotificationManager = ({ cityName }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    const granted = await requestNotificationPermissions();
    setPermissionGranted(granted);
  };

  const toggleNotifications = async (enabled) => {
    if (enabled && !permissionGranted) {
      const granted = await requestNotificationPermissions();
      if (!granted) {
        Alert.alert('Permissão Necessária', 'Ative as notificações nas configurações do dispositivo.');
        return;
      }
      setPermissionGranted(true);
    }

    if (enabled && cityName) {
      await scheduleDailyWeather(cityName);
      Alert.alert('Notificações Ativadas', `Receba previsões diárias para ${cityName} às 7h.`);
    }

    setNotificationsEnabled(enabled);
  };

  if (!cityName) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔔 Notificações do Clima</Text>
      
      <View style={styles.switchContainer}>
        <Text style={styles.label}>Notificações Diárias</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={toggleNotifications}
          disabled={!permissionGranted && !notificationsEnabled}
        />
      </View>

      <Text style={styles.description}>
        {notificationsEnabled 
          ? `Recebendo previsões para ${cityName} às 7h da manhã`
          : 'Ative para receber previsões diárias'
        }
      </Text>

      {!permissionGranted && (
        <Text style={styles.warning}>
          Permissão de notificação necessária
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    margin: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  warning: {
    fontSize: 11,
    color: '#ff6b6b',
    marginTop: 5,
  },
});

export default NotificationManager;