import React, { useState, useEffect } from 'react';
import {
  CloudSun,
  Search,
  Wind,
  Droplets,
  Thermometer,
  AlertTriangle,
  CheckCircle,
  Clock,
  Compass,
  RefreshCw,
  Sun,
  CloudRain,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WeatherData } from '../types';

export const WeatherPage: React.FC = () => {
  const { t, language } = useLanguage();

  const [searchCity, setSearchCity] = useState('');
  const [selectedCoords, setSelectedCoords] = useState<{ lat: number; lon: number; name: string }>({
    lat: 41.311081,
    lon: 69.240562,
    name: 'Tashkent, Uzbekistan',
  });

  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const cityPresets = [
    { name: 'Tashkent, UZ', lat: 41.311081, lon: 69.240562 },
    { name: 'Samarkand, UZ', lat: 39.6542, lon: 66.9597 },
    { name: 'Rome, IT', lat: 41.9028, lon: 12.4964 },
    { name: 'Ankara, TR', lat: 39.9334, lon: 32.8597 },
    { name: 'Cairo, EG', lat: 30.0444, lon: 31.2357 },
    { name: 'Des Moines (Iowa), US', lat: 41.5868, lon: -93.625 },
    { name: 'Punjab, IN', lat: 30.7333, lon: 76.7794 },
    { name: 'São Paulo, BR', lat: -23.5505, lon: -46.6333 },
  ];

  const fetchWeather = async (lat: number, lon: number, locationName: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}&location=${encodeURIComponent(locationName)}`);
      if (!res.ok) throw new Error('Weather API failed');
      const data = await res.json();
      setWeatherData(data);
    } catch (err: any) {
      console.error('Weather fetch error:', err);
      setError('Unable to load meteorological data. Showing offline agronomic estimation.');
      // Offline fallback
      setWeatherData({
        location: locationName,
        latitude: lat,
        longitude: lon,
        current: {
          temperature: 24,
          apparentTemperature: 25,
          humidity: 48,
          windSpeed: 11,
          precipitation: 0,
          pressure: 1014,
          weatherCode: 1,
          isDay: 1,
        },
        daily: {
          dates: ['2026-10-30', '2026-10-31', '2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05'],
          maxTemp: [26, 27, 24, 22, 23, 25, 26],
          minTemp: [12, 13, 11, 9, 10, 11, 12],
          precipitation: [0, 0, 4, 1, 0, 0, 0],
          rainProbability: [5, 10, 65, 30, 10, 5, 5],
          windSpeed: [12, 14, 18, 11, 9, 10, 12],
          et0: [4.2, 4.4, 3.8, 3.2, 3.5, 4.0, 4.2],
          weatherCode: [1, 2, 61, 3, 1, 1, 1],
        },
        soilCondition: {
          soilTemperature: 21,
          soilMoistureSurface: 0.28,
        },
        agriAlerts: [
          {
            type: 'spray',
            severity: 'success',
            title: 'Optimal Foliar Spraying Window',
            description: 'Wind speeds below 15 km/h and low precipitation probability create favorable conditions for micronutrient or bio-fungicide spraying.',
          },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(selectedCoords.lat, selectedCoords.lon, selectedCoords.name);
  }, [selectedCoords]);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCity.trim()) return;

    try {
      // Use Open-Meteo geocoding API
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchCity)}&count=1&language=en&format=json`
      );
      const geoData = await geoRes.json();
      if (geoData.results && geoData.results.length > 0) {
        const item = geoData.results[0];
        const newLocation = `${item.name}, ${item.country || ''}`;
        setSelectedCoords({
          lat: item.latitude,
          lon: item.longitude,
          name: newLocation,
        });
        setSearchCity('');
      } else {
        alert('Location not found. Please try another city.');
      }
    } catch {
      alert('Geocoding service unavailable.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <CloudSun className="w-4 h-4 text-emerald-600" />
          <span>Real-time Agro-Meteorology</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          {t.weather.title}
        </h1>
        <p className="text-sm text-zinc-600 mt-1 max-w-2xl">
          {t.weather.subtitle}
        </p>
      </div>

      {/* City Search and Presets */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-emerald-100 shadow-xs space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <MapPin className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Search any global city or farming region (e.g. Bukhara, Sevilla, Cordoba, Adana)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-zinc-50"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>{t.weather.searchBtn}</span>
          </button>
        </form>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-zinc-400 font-medium">Quick Centers:</span>
          {cityPresets.map((cp) => (
            <button
              key={cp.name}
              onClick={() => setSelectedCoords({ lat: cp.lat, lon: cp.lon, name: cp.name })}
              className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                selectedCoords.name === cp.name
                  ? 'bg-emerald-800 text-white font-bold'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {cp.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Meteorological Dashboard */}
      {weatherData && (
        <div className="space-y-6">
          {/* Current Conditions Bar */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-zinc-950 text-white shadow-xl relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-emerald-300">
                  Station Location:
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                  {weatherData.location}
                </h2>
                <div className="text-xs text-emerald-200/80 mt-1">
                  Lat: {weatherData.latitude.toFixed(2)}° • Lon: {weatherData.longitude.toFixed(2)}° • Live Sensor Sync
                </div>
              </div>

              {/* Big Temp */}
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-4xl sm:text-6xl font-black text-white">
                    {Math.round(weatherData.current.temperature)}°C
                  </div>
                  <span className="text-xs text-emerald-200">
                    Feels like: {Math.round(weatherData.current.apparentTemperature)}°C
                  </span>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-amber-300">
                  <Sun className="w-10 h-10 animate-spin-slow" />
                </div>
              </div>
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-emerald-300 block">{t.weather.humidity}</span>
                  <span className="text-base font-bold text-white">{weatherData.current.humidity}%</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300">
                  <Wind className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-emerald-300 block">{t.weather.wind}</span>
                  <span className="text-base font-bold text-white">{weatherData.current.windSpeed} km/h</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300">
                  <CloudRain className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-emerald-300 block">{t.weather.rain}</span>
                  <span className="text-base font-bold text-white">{weatherData.current.precipitation} mm</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-300">
                  <Thermometer className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-emerald-300 block">{t.weather.soilTemp}</span>
                  <span className="text-base font-bold text-white">{weatherData.soilCondition.soilTemperature}°C</span>
                </div>
              </div>
            </div>
          </div>

          {/* Agricultural Risk Alerts */}
          {weatherData.agriAlerts && weatherData.agriAlerts.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-800">
                {t.weather.alertsTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {weatherData.agriAlerts.map((alert, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border flex items-start gap-3 ${
                      alert.severity === 'danger'
                        ? 'bg-rose-50 border-rose-200 text-rose-950'
                        : alert.severity === 'warning'
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <AlertTriangle
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        alert.severity === 'danger'
                          ? 'text-rose-600'
                          : alert.severity === 'warning'
                          ? 'text-amber-600'
                          : 'text-emerald-600'
                      }`}
                    />
                    <div>
                      <h4 className="font-bold text-sm">{alert.title}</h4>
                      <p className="text-xs text-zinc-600 mt-0.5 leading-relaxed">
                        {alert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7-Day Forecast Table */}
          <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-800">
              {t.weather.forecast7Days}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {weatherData.daily.dates.map((date, idx) => {
                const max = weatherData.daily.maxTemp[idx];
                const min = weatherData.daily.minTemp[idx];
                const rainProb = weatherData.daily.rainProbability[idx];
                const et0Val = weatherData.daily.et0[idx];

                return (
                  <div
                    key={date}
                    className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-100 text-center space-y-1.5"
                  >
                    <span className="text-xs font-bold text-zinc-800 block">
                      {new Date(date).toLocaleDateString([], { weekday: 'short', month: 'numeric', day: 'numeric' })}
                    </span>
                    <Sun className="w-6 h-6 mx-auto text-amber-500 my-1" />
                    <div className="text-sm font-black text-zinc-900">
                      {max}° <span className="text-xs font-normal text-zinc-400">/ {min}°</span>
                    </div>
                    <div className="text-[10px] text-blue-600 font-semibold">
                      Rain: {rainProb}%
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      ET₀: {et0Val ? et0Val.toFixed(1) : 4.0} mm
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
