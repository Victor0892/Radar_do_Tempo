// app/(tabs)/compare.tsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getWeatherByCity } from '../../src/services/weatherAPI';

interface ComparedCity {
  name: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  weather: string;
}

export default function CompareScreen() {
  const [cities, setCities] = useState<ComparedCity[]>([]);
  const [newCity, setNewCity] = useState('');
  const [loading, setLoading] = useState(false);

  const addCity = async () => {
    if (!newCity.trim()) return;

    setLoading(true);
    try {
      const weatherData = await getWeatherByCity(newCity.trim());
      const city: ComparedCity = {
        name: weatherData.name,
        temperature: Math.round(weatherData.main.temp),
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
        weather: weatherData.weather[0].description
      };

      setCities(prev => [...prev, city]);
      setNewCity('');
    } catch (error) {
      alert('Cidade não encontrada');
    } finally {
      setLoading(false);
    }
  };

  const removeCity = (cityName: string) => {
    setCities(prev => prev.filter(city => city.name !== cityName));
  };

  const getBestCity = () => {
    if (cities.length === 0) return null;
    
    return cities.reduce((best, current) => {
      const bestScore = Math.abs(best.temperature - 20);
      const currentScore = Math.abs(current.temperature - 20);
      return currentScore < bestScore ? current : best;
    });
  };

  const getHottestCity = () => {
    if (cities.length === 0) return null;
    return cities.reduce((hottest, current) => 
      current.temperature > hottest.temperature ? current : hottest
    , cities[0]);
  };

  const getColdestCity = () => {
    if (cities.length === 0) return null;
    return cities.reduce((coldest, current) => 
      current.temperature < coldest.temperature ? current : coldest
    , cities[0]);
  };

  const bestCity = getBestCity();
  const hottestCity = getHottestCity();
  const coldestCity = getColdestCity();

  // Cria a lista ordenada da mais fria para a mais quente
  const sortedByTemp = [...cities].sort((a, b) => a.temperature - b.temperature);
  const coldestCitiesRanking = sortedByTemp;
  const hottestCitiesRanking = [...sortedByTemp].reverse();

  // Ranking de melhor clima (agora baseado apenas na proximidade a 20°C)
  const rankedBestClimateCities = [...cities].sort((a, b) => {
    const scoreA = Math.abs(a.temperature - 20);
    const scoreB = Math.abs(b.temperature - 20);
    return scoreA - scoreB;
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🌍 Comparar Cidades</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Adicionar cidade para comparar"
          value={newCity}
          onChangeText={setNewCity}
          onSubmitEditing={addCity}
        />
        <TouchableOpacity style={styles.addButton} onPress={addCity}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {cities.length > 0 && (
        <>
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>Resumo do Clima</Text>
            <View style={styles.summaryCards}>
              {bestCity && (
                <View style={[styles.summaryCard, { backgroundColor: '#4CAF50' }]}>
                  <Text style={styles.summaryCardLabel}>Melhor Clima</Text>
                  <Text style={styles.summaryCardText}>{bestCity.name}</Text>
                </View>
              )}
              {hottestCity && (
                <View style={[styles.summaryCard, { backgroundColor: '#FF5733' }]}>
                  <Text style={styles.summaryCardLabel}>Mais Quente</Text>
                  <Text style={styles.summaryCardText}>{hottestCity.name}</Text>
                </View>
              )}
              {coldestCity && (
                <View style={[styles.summaryCard, { backgroundColor: '#337AFF' }]}>
                  <Text style={styles.summaryCardLabel}>Mais Fria</Text>
                  <Text style={styles.summaryCardText}>{coldestCity.name}</Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.rankingContainer}>
              <Text style={styles.rankingTitle}>Ranking de Cidades Mais Frias</Text>
              {coldestCitiesRanking.map((city, index) => (
                  <View key={`cold-${city.name}`} style={styles.rankingItem}>
                      <Text style={styles.rankingPosition}>{index + 1}°</Text>
                      <Text style={styles.rankingCityName}>{city.name}</Text>
                      <Text style={styles.rankingTemperature}>{city.temperature}°C</Text>
                  </View>
              ))}
          </View>
          
          <View style={styles.rankingContainer}>
              <Text style={styles.rankingTitle}>Ranking de Cidades Mais Quentes</Text>
              {hottestCitiesRanking.map((city, index) => (
                  <View key={`hot-${city.name}`} style={styles.rankingItem}>
                      <Text style={styles.rankingPosition}>{index + 1}°</Text>
                      <Text style={styles.rankingCityName}>{city.name}</Text>
                      <Text style={styles.rankingTemperature}>{city.temperature}°C</Text>
                  </View>
              ))}
          </View>

          <View style={styles.rankingContainer}>
              <Text style={styles.rankingTitle}>Ranking de Melhor Clima</Text>
              {rankedBestClimateCities.map((city, index) => (
                  <View key={`best-${city.name}`} style={styles.rankingItem}>
                      <Text style={styles.rankingPosition}>{index + 1}°</Text>
                      <Text style={styles.rankingCityName}>{city.name}</Text>
                      <Text style={styles.rankingTemperature}>{city.temperature}°C • {city.humidity}% umid.</Text>
                  </View>
              ))}
          </View>
        </>
      )}

      <View style={styles.comparisonGrid}>
        {cities.map((city, index) => (
          <View key={city.name} style={styles.cityCard}>
            <View style={styles.cityHeader}>
              <Text style={styles.cityName}>{city.name}</Text>
              <TouchableOpacity onPress={() => removeCity(city.name)}>
                <Text style={styles.removeButton}>×</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.temperature}>{city.temperature}°C</Text>
            <Text style={styles.weather}>{city.weather}</Text>
            
            <View style={styles.details}>
              <Text>💧 {city.humidity}%</Text>
              <Text>💨 {city.windSpeed} km/h</Text>
            </View>

            {city === bestCity && (
              <Text style={styles.recommendation}>✅ Melhor Clima</Text>
            )}
            {city === hottestCity && city !== bestCity && (
              <Text style={[styles.recommendation, { color: '#FF5733' }]}>🔥 Mais Quente</Text>
            )}
            {city === coldestCity && city !== bestCity && (
              <Text style={[styles.recommendation, { color: '#337AFF' }]}>❄️ Mais Fria</Text>
            )}
          </View>
        ))}
      </View>

      {cities.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            Adicione cidades para comparar o clima!
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
  },
  addButton: {
    backgroundColor: '#007AFF',
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  summaryContainer: {
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  summaryCards: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  summaryCard: {
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
    width: '30%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryCardLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  summaryCardText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  rankingContainer: {
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rankingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  rankingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  rankingPosition: {
    fontWeight: 'bold',
    fontSize: 16,
    width: 30,
  },
  rankingCityName: {
    flex: 1,
    fontSize: 16,
  },
  rankingTemperature: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#007AFF',
  },
  comparisonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cityCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: '48%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cityName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  removeButton: {
    color: '#ff6b6b',
    fontSize: 20,
    fontWeight: 'bold',
  },
  temperature: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  weather: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
    textTransform: 'capitalize',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recommendation: {
    color: '#4CAF50',
    fontWeight: 'bold',
    marginTop: 5,
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});