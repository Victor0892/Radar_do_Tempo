import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const TemperatureChart = ({ forecastData }) => {
  if (!forecastData || !forecastData.list) return null;

  // Agrupa por dia e pega temperaturas max/min
  const dailyForecasts = {};
  forecastData.list.forEach(item => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!dailyForecasts[date]) {
      dailyForecasts[date] = {
        minTemp: item.main.temp,
        maxTemp: item.main.temp,
        date: item.dt,
        weather: item.weather[0]
      };
    } else {
      dailyForecasts[date].minTemp = Math.min(dailyForecasts[date].minTemp, item.main.temp);
      dailyForecasts[date].maxTemp = Math.max(dailyForecasts[date].maxTemp, item.main.temp);
    }
  });

  const dailyData = Object.values(dailyForecasts).slice(0, 5);

  const overallMax = Math.max(...dailyData.map(d => d.maxTemp));
  const overallMin = Math.min(...dailyData.map(d => d.minTemp));
  const tempRange = overallMax - overallMin;

  return (
    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>Previsão 5 Dias</Text>
      
      <View style={styles.chartContainer}>
        {dailyData.map((day, index) => {
          const maxHeight = ((day.maxTemp - overallMin) / tempRange) * 60 + 20;
          const minHeight = ((day.minTemp - overallMin) / tempRange) * 60 + 20;

          return (
            <View key={index} style={styles.dayColumn}>
              <Text style={styles.date}>
                {new Date(day.date * 1000).toLocaleDateString('pt-BR', { 
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short'
                })}
              </Text>
              
              <View style={styles.tempBars}>
                <View style={[styles.maxTempBar, { height: maxHeight }]} />
                <View style={[styles.minTempBar, { height: minHeight }]} />
              </View>
              
              <View style={styles.tempLabels}>
                <Text style={styles.maxTempLabel}>{Math.round(day.maxTemp)}°</Text>
                <Text style={styles.minTempLabel}>{Math.round(day.minTemp)}°</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  chartCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 15,
    borderRadius: 10,
    margin: 20,
    marginTop: 10,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  date: {
    fontSize: 10,
    textAlign: 'center',
    marginBottom: 5,
    fontWeight: 'bold',
  },
  tempBars: {
    height: 60,
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 5,
  },
  maxTempBar: {
    width: 8,
    backgroundColor: '#ff6b35',
    borderRadius: 4,
    marginBottom: 2,
  },
  minTempBar: {
    width: 8,
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  tempLabels: {
    alignItems: 'center',
  },
  maxTempLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  minTempLabel: {
    fontSize: 10,
    color: '#4A90E2',
  },
});

export default TemperatureChart;