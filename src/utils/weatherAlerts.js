// src/utils/weatherAlerts.js
export const weatherAlerts = {
  extreme_heat: {
    condition: (temp, data) => temp > 35,
    message: '🌡️ Alerta de Calor Extremo',
    color: '#ff6b6b',
    icon: '🔥',
    level: 'high',
    advice: 'Evite exposição ao sol entre 10h-16h. Hidrate-se frequentemente.'
  },
  heavy_rain: {
    condition: (temp, data) => data.weather[0].description.includes('heavy') || data.rain && data.rain['1h'] > 10,
    message: '🌧️ Alerta de Chuva Forte',
    color: '#4dabf7',
    icon: '⛈️',
    level: 'medium',
    advice: 'Leve guarda-chuva e evite áreas alagadas.'
  },
  high_uv: {
    condition: (temp, data, extraData) => extraData && extraData.uvi > 8,
    message: '☀️ Índice UV Muito Alto',
    color: '#ffd43b',
    icon: '🛡️',
    level: 'medium',
    advice: 'Use protetor solar FPS 50+ e evite sol entre 10h-16h.'
  },
  strong_wind: {
    condition: (temp, data) => data.wind.speed > 25,
    message: '💨 Ventos Fortes',
    color: '#74c0fc',
    icon: '💨',
    level: 'medium',
    advice: 'Cuidado com objetos soltos. Evite atividades ao ar livre.'
  },
  thunderstorm: {
    condition: (temp, data) => data.weather[0].main === 'Thunderstorm',
    message: '⚡ Tempestade com Raios',
    color: '#9c36b5',
    icon: '⚡',
    level: 'high',
    advice: 'Evite áreas abertas e não use equipamentos elétricos.'
  },
  cold_wave: {
    condition: (temp, data) => temp < 5,
    message: '❄️ Onda de Frio Intenso',
    color: '#a5d8ff',
    icon: '🧥',
    level: 'medium',
    advice: 'Use roupas quentes e evite exposição prolongada ao frio.'
  }
};

export const checkWeatherAlerts = (weatherData, extraData) => {
  const alerts = [];
  const currentTemp = weatherData.main.temp;

  Object.values(weatherAlerts).forEach(alert => {
    if (alert.condition(currentTemp, weatherData, extraData)) {
      alerts.push(alert);
    }
  });

  return alerts.sort((a, b) => {
    const priority = { high: 3, medium: 2, low: 1 };
    return priority[b.level] - priority[a.level];
  });
};