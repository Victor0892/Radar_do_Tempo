// src/utils/weatherStats.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const STATS_KEY = 'weather_statistics';

export const saveWeatherStats = async (cityName, weatherData) => {
  try {
    const stats = await getWeatherStats();
    const today = new Date().toDateString();
    
    if (!stats[cityName]) {
      stats[cityName] = {};
    }

    stats[cityName][today] = {
      temperature: weatherData.main.temp,
      humidity: weatherData.main.humidity,
      pressure: weatherData.main.pressure,
      weather: weatherData.weather[0].main,
      timestamp: Date.now()
    };

    // Manter apenas últimos 30 dias
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    Object.keys(stats[cityName]).forEach(date => {
      if (stats[cityName][date].timestamp < thirtyDaysAgo) {
        delete stats[cityName][date];
      }
    });

    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (error) {
    console.error('Erro ao salvar estatísticas:', error);
  }
};

export const getWeatherStats = async () => {
  try {
    const stats = await AsyncStorage.getItem(STATS_KEY);
    return stats ? JSON.parse(stats) : {};
  } catch (error) {
    console.error('Erro ao carregar estatísticas:', error);
    return {};
  }
};

export const getCityStats = async (cityName) => {
  const stats = await getWeatherStats();
  const cityStats = stats[cityName] || {};
  
  const temperatures = Object.values(cityStats).map(day => day.temperature);
  const humidities = Object.values(cityStats).map(day => day.humidity);

  return {
    avgTemperature: temperatures.length ? 
      Math.round(temperatures.reduce((a, b) => a + b) / temperatures.length) : null,
    maxTemperature: temperatures.length ? Math.max(...temperatures) : null,
    minTemperature: temperatures.length ? Math.min(...temperatures) : null,
    avgHumidity: humidities.length ? 
      Math.round(humidities.reduce((a, b) => a + b) / humidities.length) : null,
    daysRecorded: temperatures.length
  };
};