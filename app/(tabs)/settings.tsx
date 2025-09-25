// app/(tabs)/settings.tsx
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../src/context/ThemeContext';

export default function SettingsScreen() {
  const { theme, themeName, setThemeName, themes } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>Configurações</Text>
      
      <View style={[styles.section, { backgroundColor: theme.card }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Tema</Text>
        
        {themes.map((themeOption) => (
          <TouchableOpacity
            key={themeOption}
            style={[
              styles.themeOption,
              themeName === themeOption && styles.themeOptionSelected
            ]}
            onPress={() => setThemeName(themeOption)}
          >
            <View style={[styles.radio, themeName === themeOption && styles.radioSelected]} />
            <Text style={[styles.themeText, { color: theme.text }]}>
              {themeOption === 'auto' ? 'Automático (Sistema)' : 
               themeOption === 'light' ? 'Claro' : 'Escuro'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 5,
  },
  themeOptionSelected: {
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginRight: 10,
  },
  radioSelected: {
    backgroundColor: '#007AFF',
  },
  themeText: {
    fontSize: 16,
  },
});