// app/(tabs)/history.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getWeatherByCity } from '../../src/services/weatherAPI';
import { clearHistory, getHistory, removeFromHistory } from '../../src/utils/storage';
import { getCityStats } from '../../src/utils/weatherStats';

// ✅ Defina a interface para as estatísticas da cidade.
//    As propriedades agora aceitam 'number' ou 'null'.
interface CityStats {
  avgTemperature: number | null;
  maxTemperature: number | null;
  minTemperature: number | null;
  avgHumidity: number | null;
  daysRecorded: number;
}

// ✅ Defina a interface para cada item do histórico.
interface HistoryItem {
  cityName: string;
  currentTemp?: number;
}

// ✅ O tipo do objeto de estado 'cityStats' é um 'Record'.
type CityStatsRecord = Record<string, CityStats>;

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [cityStats, setCityStats] = useState<CityStatsRecord>({});

  useEffect(() => {
    loadHistoryWithTemps();
  }, []);

  const loadCityStats = async () => {
    const stats: CityStatsRecord = {};
    for (const item of history) {
      // ✅ A função getCityStats agora retorna o tipo correto, compatível com a interface CityStats
      stats[item.cityName] = await getCityStats(item.cityName);
    }
    setCityStats(stats);
  };

  useEffect(() => {
    if (history.length > 0) {
      loadCityStats();
    }
  }, [history]);

  const loadHistoryWithTemps = async () => {
    try {
      const cityNames = await getHistory();
      const historyWithTemps: HistoryItem[] = [];

      for (const cityName of cityNames) {
        try {
          const weatherData = await getWeatherByCity(cityName);
          historyWithTemps.push({
            cityName,
            currentTemp: Math.round(weatherData.main.temp),
          });
        } catch (error) {
          historyWithTemps.push({ cityName });
        }
      }

      setHistory(historyWithTemps);
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteCity = async (cityName: string) => {
    await removeFromHistory(cityName);
    loadHistoryWithTemps();
  };

  const clearAllHistory = async () => {
    await clearHistory();
    setHistory([]);
    setCityStats({});
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Histórico de Cidades</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={clearAllHistory} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Limpar Tudo</Text>
          </TouchableOpacity>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="time-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>Nenhuma cidade no histórico</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.historyItem}>
              <View style={styles.cityInfo}>
                <Text style={styles.cityName}>{item.cityName}</Text>
                {item.currentTemp && (
                  <Text style={styles.temperature}>{item.currentTemp}°C</Text>
                )}
                {cityStats[item.cityName]?.daysRecorded > 0 && (
                  <Text style={styles.stats}>
                    📊 {cityStats[item.cityName].avgTemperature}°C (média) •
                    {cityStats[item.cityName].daysRecorded} dias
                  </Text>
                )}
              </View>
              <TouchableOpacity
                onPress={() => deleteCity(item.cityName)}
                style={styles.deleteButton}
              >
                <Ionicons name="trash-outline" size={20} color="#ff3b30" />
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#ff3b30',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 5,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 12,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  temperature: {
    fontSize: 16,
    color: '#666',
  },
  deleteButton: {
    padding: 5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    marginTop: 10,
  },
  stats: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});