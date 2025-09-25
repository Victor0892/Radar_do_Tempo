// app/(tabs)/map.tsx
import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Platform, StyleSheet, Text, View } from 'react-native';
import { getWeatherByCoords } from '../../src/services/weatherAPI';


// Só importa react-native-maps se NÃO for web
let MapView: any, Marker: any, PROVIDER_GOOGLE: any;
if (Platform.OS !== 'web') {
  const RNMaps = require('react-native-maps');
  MapView = RNMaps.default;
  Marker = RNMaps.Marker;
  PROVIDER_GOOGLE = RNMaps.PROVIDER_GOOGLE;
}

interface WeatherMarker {
  id: string;
  latitude: number;
  longitude: number;
  temperature: number;
  cityName: string;
  weather: string;
}

export default function WeatherMapScreen() {
  const [userLocation, setUserLocation] = useState<any>(null);
  const [weatherMarkers, setWeatherMarkers] = useState<WeatherMarker[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (Platform.OS !== 'web') {
      loadMapData();
    } else {
      setLoading(false); // no web não carrega mapa
    }
  }, []);

  const loadMapData = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        throw new Error('Permissão de localização negada');
      }

      const location = await Location.getCurrentPositionAsync({});
      setUserLocation(location.coords);

      const nearbyCities = [
        { name: 'Localização Atual', lat: location.coords.latitude, lon: location.coords.longitude },
        { name: 'São Paulo', lat: -23.5505, lon: -46.6333 },
        { name: 'Rio de Janeiro', lat: -22.9068, lon: -43.1729 },
        { name: 'Belo Horizonte', lat: -19.9167, lon: -43.9345 },
        { name: 'Brasília', lat: -15.7801, lon: -47.9292 },
      ];

      const markers: WeatherMarker[] = [];

      for (const city of nearbyCities) {
        try {
          const weatherData = await getWeatherByCoords(city.lat, city.lon);
          markers.push({
            id: city.name,
            latitude: city.lat,
            longitude: city.lon,
            temperature: Math.round(weatherData.main.temp),
            cityName: city.name,
            weather: weatherData.weather[0].main
          });
        } catch (error) {
          console.error(`Erro ao carregar ${city.name}:`, error);
        }
      }

      setWeatherMarkers(markers);
    } catch (error) {
      console.error('Erro no mapa:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMarkerColor = (temp: number) => {
    if (temp > 30) return '#ff6b6b';
    if (temp > 20) return '#ffa94d';
    if (temp > 10) return '#4dabf7';
    return '#74c0fc';
  };

  const getWeatherIcon = (weather: string) => {
    const icons: Record<string, string> = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Snow': '❄️',
      'Thunderstorm': '⛈️'
    };
    return icons[weather] || '🌤️';
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Carregando mapa meteorológico...</Text>
      </View>
    );
  }

  // Renderização diferente no Web
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🗺️ Mapa Meteorológico</Text>
        <View style={styles.webMessage}>
          <Text style={{ fontSize: 16, textAlign: 'center' }}>
            O mapa não está disponível na versão Web.  
            Acesse pelo aplicativo no celular 📱
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ Mapa Meteorológico</Text>

      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: userLocation?.latitude || -23.5505,
          longitude: userLocation?.longitude || -46.6333,
          latitudeDelta: 15,
          longitudeDelta: 15,
        }}
      >
        {weatherMarkers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude
            }}
            title={marker.cityName}
            description={`${marker.temperature}°C - ${marker.weather}`}
          >
            <View style={[styles.marker, { backgroundColor: getMarkerColor(marker.temperature) }]}>
              <Text style={styles.markerText}>
                {getWeatherIcon(marker.weather)} {marker.temperature}°
              </Text>
            </View>
          </Marker>
        ))}
      </MapView>

      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Legenda de Temperatura:</Text>
        <View style={styles.legendItems}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#ff6b6b' }]} />
            <Text>Acima de 30°C</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#ffa94d' }]} />
            <Text>20°C - 30°C</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#4dabf7' }]} />
            <Text>10°C - 20°C</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#74c0fc' }]} />
            <Text>Abaixo de 10°C</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height * 0.7,
  },
  marker: {
    padding: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  legend: {
    padding: 15,
    backgroundColor: 'white',
  },
  legendTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  legendItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    width: '48%',
  },
  legendColor: {
    width: 15,
    height: 15,
    borderRadius: 3,
    marginRight: 5,
  },
  webMessage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  }
});
