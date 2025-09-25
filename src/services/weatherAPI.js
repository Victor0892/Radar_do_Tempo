// src/services/weatherAPI.js
const API_KEY = '57923f7998801edbad410cd03a255885'; // COLE SUA CHAVE!
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Mock para previsão de 5 dias
export const mockForecastData = {
  list: [
    // Hoje
    {
      dt: Math.floor(Date.now() / 1000),
      main: { temp: 25, feels_like: 27, humidity: 65, pressure: 1013 },
      weather: [{ main: "Clouds", description: "nublado", icon: "04d" }],
      wind: { speed: 3.5, deg: 180 },
      dt_txt: new Date().toISOString()
    },
    // Próximos dias (simplificado)
    { dt: Math.floor(Date.now() / 1000) + 86400, main: { temp: 26 }, weather: [{ main: "Clear" }] },
    { dt: Math.floor(Date.now() / 1000) + 172800, main: { temp: 24 }, weather: [{ main: "Rain" }] },
    { dt: Math.floor(Date.now() / 1000) + 259200, main: { temp: 23 }, weather: [{ main: "Clouds" }] },
    { dt: Math.floor(Date.now() / 1000) + 345600, main: { temp: 22 }, weather: [{ main: "Clear" }] }
  ]
};

// API para clima atual (JÁ EXISTIA)
export const getWeatherByCity = async (cityName) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=pt_br`
    );
    if (!response.ok) throw new Error('Cidade não encontrada');
    return await response.json();
  } catch (error) {
    console.log('Erro API atual, usando mock:', error);
    return { name: cityName, main: { temp: 25 }, weather: [{ main: "Clouds" }] };
  }
};

// NOVA FUNÇÃO: Previsão 5 dias
export const get5DayForecast = async (cityName) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${cityName}&appid=${API_KEY}&units=metric&lang=pt_br`
    );
    if (!response.ok) throw new Error('Previsão não encontrada');
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('Erro previsão, usando mock:', error);
    return mockForecastData;
  }
};

// NOVA FUNÇÃO: Dados extras (UV, nascer/pôr do sol)
export const getExtraWeatherData = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&appid=${API_KEY}&units=metric`
    );
    if (response.ok) {
      const data = await response.json();
      return data.daily[0]; // Retorna dados do dia atual
    }
  } catch (error) {
    console.log('Erro dados extras:', error);
  }
  // Mock fallback
  return {
    sunrise: Math.floor(Date.now() / 1000) + 21600, // 6h da manhã
    sunset: Math.floor(Date.now() / 1000) + 64800,  // 18h da tarde
    uvi: 5.2
  };
};

// Busca clima por coordenadas GPS

export const getWeatherByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`
    );
    
    if (!response.ok) {
      throw new Error('Localização não encontrada');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('Erro GPS, usando mock:', error);
    return { 
      name: "Localização Atual", 
      main: { temp: 25 },
      weather: [{ main: "Clouds", description: "nublado" }],
      wind: { speed: 3.5 }
    };
  }
};

export const get5DayForecastByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`
    );
    if (!response.ok) throw new Error('Previsão não encontrada');
    return await response.json();
  } catch (error) {
    console.log('Erro previsão GPS:', error);
    return mockForecastData;
  }
};

