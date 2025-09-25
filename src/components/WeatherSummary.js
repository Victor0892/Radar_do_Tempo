import { StyleSheet, Text, View } from 'react-native';

const WeatherSummary = ({ weatherData, extraData }) => {
  if (!weatherData) return null;

  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>Resumo do Dia</Text>
      
      <View style={styles.summaryGrid}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Vento</Text>
          <Text style={styles.summaryValue}>{weatherData.wind?.speed || 0} km/h</Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Pressão</Text>
          <Text style={styles.summaryValue}>{weatherData.main?.pressure || 0} hPa</Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>UV</Text>
          <Text style={styles.summaryValue}>{extraData?.uvi || 'N/A'}</Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Umidade</Text>
          <Text style={styles.summaryValue}>{weatherData.main?.humidity || 0}%</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 15,
    borderRadius: 10,
    margin: 20,
    marginBottom: 10,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WeatherSummary;