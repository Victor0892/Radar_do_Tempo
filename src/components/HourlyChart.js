// src/components/HourlyChart.js
import { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const HourlyChart = ({ forecastData }) => {
  const [selectedHour, setSelectedHour] = useState(null);

  if (!forecastData || !forecastData.list) return null;

  // Pega previsão das próximas 12 horas
  const hourlyData = forecastData.list.slice(0, 12);
  
  const labels = hourlyData.map((item, index) => {
    const date = new Date(item.dt * 1000);
    return `${date.getHours()}h`;
  });

  const temperatures = hourlyData.map(item => item.main.temp);

  const chartData = {
    labels,
    datasets: [
      {
        data: temperatures,
        color: (opacity = 1) => `rgba(255, 107, 53, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: '#ff6b35',
    },
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📈 Temperatura nas Próximas Horas</Text>
      
      <LineChart
        data={chartData}
        width={Dimensions.get('window').width - 40}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
        onDataPointClick={({ index }) => setSelectedHour(hourlyData[index])}
      />

      {selectedHour && (
        <View style={styles.tooltip}>
          <Text style={styles.tooltipText}>
            {new Date(selectedHour.dt * 1000).getHours()}h: {Math.round(selectedHour.main.temp)}°C
          </Text>
          <Text style={styles.tooltipDesc}>
            {selectedHour.weather[0].description}
          </Text>
        </View>
      )}

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendColor, { backgroundColor: '#ff6b35' }]} />
          <Text style={styles.legendText}>Temperatura (°C)</Text>
        </View>
      </View>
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
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  chart: {
    borderRadius: 10,
  },
  tooltip: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    alignItems: 'center',
  },
  tooltipText: {
    color: 'white',
    fontWeight: 'bold',
  },
  tooltipDesc: {
    color: '#ccc',
    fontSize: 12,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 5,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
});

export default HourlyChart;