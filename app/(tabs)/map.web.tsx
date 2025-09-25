// app/(tabs)/map.web.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function WeatherMapScreen() {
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  webMessage: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  }
});