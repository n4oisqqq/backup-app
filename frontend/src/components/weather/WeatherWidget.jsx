import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, Eye, Thermometer, CloudDrizzle, CloudFog } from 'lucide-react';
import { formatDate, getWeatherIcon } from '../../utils/helpers';

const WeatherWidget = ({ lat = 13.0293, lon = 123.445 }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;

  const iconComponents = {
    clear: Sun,
    clouds: Cloud,
    rain: CloudRain,
    drizzle: CloudDrizzle,
    thunderstorm: CloudLightning,
    snow: CloudSnow,
    mist: CloudFog,
  };

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        
        // Fetch current weather and forecast in parallel
        const [currentRes, forecastRes] = await Promise.all([
          fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`),
          fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        ]);

        if (!currentRes.ok || !forecastRes.ok) {
          throw new Error('Failed to fetch weather data');
        }

        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();

        setCurrentWeather(currentData);
        
        // Process forecast to get one entry per day
        const dailyForecast = [];
        const seenDates = new Set();
        
        for (const item of forecastData.list) {
          const date = new Date(item.dt * 1000).toDateString();
          if (!seenDates.has(date) && dailyForecast.length < 5) {
            seenDates.add(date);
            dailyForecast.push(item);
          }
        }
        
        setForecast(dailyForecast);
        setError(null);
      } catch (err) {
        console.error('Weather fetch error:', err);
        setError('Unable to load weather data');
      } finally {
        setLoading(false);
      }
    };

    if (apiKey) {
      fetchWeather();
    } else {
      setError('Weather API key not configured');
      setLoading(false);
    }
  }, [lat, lon, apiKey]);

  if (loading) {
    return (
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 animate-pulse">
        <div className="h-20 bg-white/30 rounded-lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4">
        <p className="text-white/80 text-sm text-center">{error}</p>
      </div>
    );
  }

  const weatherType = getWeatherIcon(currentWeather?.weather?.[0]?.id || 800);
  const WeatherIcon = iconComponents[weatherType] || Sun;
  const tempC = Math.round(currentWeather?.main?.temp || 0);
  const tempF = Math.round((tempC * 9/5) + 32);
  const feelsLike = Math.round(currentWeather?.main?.feels_like || 0);

  return (
    <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white/20 animate-slide-down">
      {/* Current Weather */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-yellow-500/30 rounded-xl">
            <WeatherIcon className="w-10 h-10 text-yellow-400" />
          </div>
          <div>
            <p className="text-3xl font-bold text-white">{tempC}°C</p>
            <p className="text-sm text-white/80">{tempF}°F</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-white">{currentWeather?.name}</p>
          <p className="text-xs text-white/80 capitalize">{currentWeather?.weather?.[0]?.description}</p>
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="flex flex-col items-center p-2 bg-white/10 rounded-lg">
          <Thermometer className="w-4 h-4 text-white/80 mb-1" />
          <span className="text-xs text-white/60">Feels</span>
          <span className="text-sm font-semibold text-white">{feelsLike}°</span>
        </div>
        <div className="flex flex-col items-center p-2 bg-white/10 rounded-lg">
          <Droplets className="w-4 h-4 text-white/80 mb-1" />
          <span className="text-xs text-white/60">Humidity</span>
          <span className="text-sm font-semibold text-white">{currentWeather?.main?.humidity}%</span>
        </div>
        <div className="flex flex-col items-center p-2 bg-white/10 rounded-lg">
          <Wind className="w-4 h-4 text-white/80 mb-1" />
          <span className="text-xs text-white/60">Wind</span>
          <span className="text-sm font-semibold text-white">{Math.round(currentWeather?.wind?.speed || 0)}m/s</span>
        </div>
        <div className="flex flex-col items-center p-2 bg-white/10 rounded-lg">
          <Eye className="w-4 h-4 text-white/80 mb-1" />
          <span className="text-xs text-white/60">Visibility</span>
          <span className="text-sm font-semibold text-white">{Math.round((currentWeather?.visibility || 0) / 1000)}km</span>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="border-t border-white/20 pt-3">
        <p className="text-xs text-white/60 mb-2 font-medium">5-Day Forecast</p>
        <div className="flex justify-between">
          {forecast.map((day, index) => {
            const dayWeatherType = getWeatherIcon(day.weather?.[0]?.id || 800);
            const DayIcon = iconComponents[dayWeatherType] || Sun;
            return (
              <div key={index} className="flex flex-col items-center">
                <span className="text-xs text-white/60">{formatDate(day.dt, 'short')}</span>
                <DayIcon className="w-5 h-5 text-yellow-400 my-1" />
                <span className="text-xs font-semibold text-white">{Math.round(day.main.temp)}°</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
