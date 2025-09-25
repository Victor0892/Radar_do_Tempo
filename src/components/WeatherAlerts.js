// src/components/WeatherAlerts.js
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { checkWeatherAlerts } from '../utils/weatherAlerts';

const WeatherAlerts = ({ weatherData, extraData }) => {
  if (!weatherData) return null;

  const alerts = checkWeatherAlerts(weatherData, extraData);
  if (alerts.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚨 Alertas Meteorológicos</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {alerts.map((alert, index) => (
          <View key={index} style={[styles.alertCard, { backgroundColor: alert.color }]}>
            <Text style={styles.alertIcon}>{alert.icon}</Text>
            <Text style={styles.alertMessage}>{alert.message}</Text>
            <TouchableOpacity style={styles.infoButton}>
              <Ionicons name="information-circle" size={20} color="white" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    marginRight: 10,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  alertMessage: {
    color: 'white',
    fontWeight: 'bold',
    flex: 1,
    fontSize: 14,
  },
  infoButton: {
    padding: 4,
  },
});

export default WeatherAlerts;