// src/components/WeatherCard.js
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
// ✅ Importe o componente NotificationManager
import NotificationManager from './NotificationManager';

const getWeatherIcon = (weatherMain) => {
  const iconMap = {
    'Clear': 'sunny-outline',
    'Clouds': 'cloud-outline',
    'Rain': 'rainy-outline',
    'Snow': 'snow-outline',
    'Thunderstorm': 'flash-outline',
    'Drizzle': 'rainy-outline',
    'Mist': 'cloudy-outline',
    'Fog': 'cloudy-outline',
    'Haze': 'cloudy-outline'
  };
  return iconMap[weatherMain] || 'cloud-outline';
};

const WeatherCard = ({ weatherData, extraData }) => {
  if (!weatherData) {
    return (
      <View style={styles.card}>
        <Text>Digite uma cidade para buscar</Text>
      </View>
    );
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weatherData.name}</Text>
      <Ionicons 
        name={getWeatherIcon(weatherData.weather[0].main)} 
        size={60} 
        color="#ff9500" 
      />
      <Text style={styles.temp}>
        {Math.round(weatherData.main.temp)}°C
      </Text>
      <Text style={styles.description}>
        {weatherData.weather[0].description}
      </Text>
      <View style={styles.extraInfo}>
        <Text>Sensação: {Math.round(weatherData.main.feels_like)}°C</Text>
        <Text>Umidade: {weatherData.main.humidity}%</Text>
        <Text>Vento: {weatherData.wind?.speed || 0} km/h</Text>
        <Text>Pressão: {weatherData.main.pressure} hPa</Text>
        {extraData && (
          <>
            <Text>Nascer do sol: {formatTime(extraData.sunrise)}</Text>
            <Text>Pôr do sol: {formatTime(extraData.sunset)}</Text>
            <Text>Índice UV: {extraData.uvi}</Text>
          </>
        )}
      </View>
      {/* ✅ Adicione o componente NotificationManager aqui */}
      <NotificationManager cityName={weatherData.name} />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  city: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  temp: {
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  description: {
    fontSize: 18,
    textTransform: 'capitalize',
    marginBottom: 10,
  },
  extraInfo: {
    marginTop: 10,
    alignItems: 'center',
  },
});

export default WeatherCard;