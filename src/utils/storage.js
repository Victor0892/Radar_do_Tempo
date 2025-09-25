// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = 'weather_search_history';

export const saveToHistory = async (cityName) => {
  try {
    const history = await getHistory();
    // Remove duplicatas e mantém apenas os 5 mais recentes
    const newHistory = [
      cityName, 
      ...history.filter(city => city !== cityName)
    ].slice(0, 5);
    
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    return true;
  } catch (error) {
    console.error('Erro ao salvar histórico:', error);
    return false;
  }
};

export const getHistory = async () => {
  try {
    const history = await AsyncStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Erro ao carregar histórico:', error);
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
    return true;
  } catch (error) {
    console.error('Erro ao limpar histórico:', error);
    return false;
  }
};

export const removeFromHistory = async (cityName) => {
  try {
    const history = await getHistory();
    const newHistory = history.filter(city => city !== cityName);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    return true;
  } catch (error) {
    console.error('Erro ao remover do histórico:', error);
    return false;
  }
};