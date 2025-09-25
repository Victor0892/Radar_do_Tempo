import { Ionicons } from '@expo/vector-icons'; // ✅ IMPORT ADICIONADO
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import TemperatureChart from '../../src/components/TemperatureChart';
import WeatherCard from '../../src/components/WeatherCard';
import WeatherSummary from '../../src/components/WeatherSummary';

import * as Location from 'expo-location';
import AutoCompleteSearch from '../../src/components/AutoCompleteSearch';
import HourlyChart from '../../src/components/HourlyChart';
import WeatherAlerts from '../../src/components/WeatherAlerts';
import { get5DayForecast, get5DayForecastByCoords, getExtraWeatherData, getWeatherByCity, getWeatherByCoords } from '../../src/services/weatherAPI'; // ✅ FUNÇÕES GPS ADICIONADAS
import { getHistory, saveToHistory } from '../../src/utils/storage';
import { saveWeatherStats } from '../../src/utils/weatherStats';


// FUNÇÃO para determinar background
const getBackgroundColor = () => {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 18) {
    return '#87CEEB'; // Azul céu (dia)
  } else {
    return '#191970'; // Azul escuro (noite)
  }
};

// FUNÇÃO para determinar cor do texto
const getTextColor = () => {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? '#000000' : '#FFFFFF';
};

export default function TabOneScreen() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [extraData, setExtraData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const router = useRouter();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const history = await getHistory();
      setSearchHistory(history);
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
    }
  }; 

  const handleSearch = async (cityName: string) => {
    setLoading(true);
    setError('');
    
    try {
      const [current, forecast] = await Promise.all([
        getWeatherByCity(cityName),
        get5DayForecast(cityName)
      ]);
      
      setWeatherData(current);
      setForecastData(forecast);
      
      if (current.coord) {
        const extra = await getExtraWeatherData(current.coord.lat, current.coord.lon);
        setExtraData(extra);
      }
      
      await saveToHistory(cityName);
      loadHistory();
    } catch (error) {
      setError('Erro ao buscar dados da cidade');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGPSLocation = async () => {
    setLoading(true);
    setError('');
    
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Permissão de localização negada');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const [current, forecast] = await Promise.all([
        getWeatherByCoords(location.coords.latitude, location.coords.longitude),
        get5DayForecastByCoords(location.coords.latitude, location.coords.longitude)
      ]);
      
      setWeatherData(current);
      saveWeatherStats(current.name, current);
      setForecastData(forecast);
      
      const extra = await getExtraWeatherData(location.coords.latitude, location.coords.longitude);
      setExtraData(extra);
      
      // Salva a localização atual no histórico
      if (current.name) {
        await saveToHistory(current.name);
        loadHistory();
      }
      
    } catch (error) {
      setError('Erro ao obter localização');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: getBackgroundColor() }]}>
      <Text style={[styles.title, { color: getTextColor() }]}>Radar do Tempo</Text>
      
      <TouchableOpacity onPress={handleGPSLocation} style={styles.gpsButton}>
        <Ionicons name="navigate" size={20} color={getTextColor()} />
        <Text style={[styles.gpsButtonText, { color: getTextColor() }]}>Minha Localização</Text>
      </TouchableOpacity>
      
      <AutoCompleteSearch onSearch={handleSearch} textColor={getTextColor()} />
      
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      {error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity 
        style={styles.historyLink}
        onPress={() => router.push('/(tabs)/history')} // ✅ ROTA CORRIGIDA
      >
        <Text style={[styles.historyLinkText, { color: getTextColor() }]}>
          📋 Ver Histórico Completo →
        </Text>
      </TouchableOpacity>

      <WeatherSummary weatherData={weatherData} extraData={extraData} />
      <WeatherAlerts weatherData={weatherData} extraData={extraData} />
      
      <Animated.View entering={FadeIn.duration(800)}>
        <WeatherCard weatherData={weatherData} extraData={extraData} />
      </Animated.View>

      {forecastData && (
        <Animated.View entering={FadeIn.duration(800).delay(200)}>
          <TemperatureChart forecastData={forecastData} />
          <HourlyChart forecastData={forecastData} />
        </Animated.View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    margin: 10,
  },
  historyLink: {
    padding: 10,
    alignItems: 'center',
  },
  historyLinkText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  gpsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 10,
  },
  gpsButtonText: {
    marginLeft: 5,
    fontSize: 16,
    fontWeight: 'bold',
  },
});