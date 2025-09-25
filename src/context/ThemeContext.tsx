// src/context/ThemeContext.tsx

import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

// ✅ Defina os tipos para os temas e o nome do tema
type ThemeName = 'light' | 'dark' | 'auto';

interface Theme {
  background: string;
  text: string;
  card: string;
  primary: string;
  secondary: string;
}

interface ThemeContextType {
  theme: Theme;
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
  // ✅ Adicione o tipo para o array de temas
  themes: ThemeName[]; 
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// ✅ Crie um objeto com tipos explícitos para os temas
const allThemes: Record<'light' | 'dark', Theme> = {
  light: {
    background: '#ffffff',
    text: '#000000',
    card: '#f8f9fa',
    primary: '#007AFF',
    secondary: '#6c757d',
  },
  dark: {
    background: '#1a1a1a',
    text: '#ffffff',
    card: '#2d2d2d',
    primary: '#0A84FF',
    secondary: '#8e8e93',
  },
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemTheme = useColorScheme();
  // ✅ Defina o tipo de estado
  const [themeName, setThemeName] = useState<ThemeName>('auto');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('app_theme');
      // ✅ Verifique se o tema salvo é um tema válido
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'auto')) {
        setThemeName(savedTheme);
      }
    } catch (error) {
      console.error('Erro ao carregar tema:', error);
    } finally {
      setIsLoaded(true);
    }
  };

  const saveTheme = async (theme: ThemeName) => {
    try {
      await AsyncStorage.setItem('app_theme', theme);
    } catch (error) {
      console.error('Erro ao salvar tema:', error);
    }
  };

  const setTheme = (theme: ThemeName) => {
    setThemeName(theme);
    saveTheme(theme);
  };

  const getCurrentTheme = (): Theme => {
    if (themeName === 'auto') {
      // ✅ Use o tema do sistema, fallback para 'light' se não for 'dark'
      return allThemes[systemTheme === 'dark' ? 'dark' : 'light'];
    }
    return allThemes[themeName];
  };

  if (!isLoaded) {
    return null; 
  }

  return (
    <ThemeContext.Provider value={{
      theme: getCurrentTheme(),
      themeName,
      setThemeName: setTheme,
      // ✅ Defina o array de temas explicitamente
      themes: ['auto', 'light', 'dark'], 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};