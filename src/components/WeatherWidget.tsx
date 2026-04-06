"use client";

import { useState, useEffect, FormEvent } from "react";
import { WeatherData } from "@/types";

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("London");
  const [input, setInput] = useState("London");

  async function fetchWeather(targetCity: string) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(targetCity)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to fetch weather");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch {
      setError("Network error — please try again");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather(city);
  }, [city]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) setCity(trimmed);
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-700">Weather</h2>
        <span className="text-xs text-slate-400">OpenWeatherMap</span>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search city..."
          className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-slate-50"
        />
        <button
          type="submit"
          className="text-sm px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Search
        </button>
      </form>

      {loading && (
        <div className="flex flex-col gap-3 animate-pulse">
          <div className="h-12 w-32 bg-slate-100 rounded-lg" />
          <div className="h-5 w-48 bg-slate-100 rounded" />
          <div className="flex gap-4">
            <div className="h-4 w-24 bg-slate-100 rounded" />
            <div className="h-4 w-24 bg-slate-100 rounded" />
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="text-sm text-red-500 bg-red-50 rounded-lg px-4 py-3 border border-red-100">
          {error}
        </div>
      )}

      {weather && !loading && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.description}
              width={64}
              height={64}
              className="-ml-2"
            />
            <div>
              <div className="text-4xl font-bold text-slate-800">
                {weather.temp}°C
              </div>
              <div className="text-sm text-slate-500">
                Feels like {weather.feelsLike}°C
              </div>
            </div>
          </div>
          <div className="text-slate-700 font-medium capitalize">
            {weather.description}
          </div>
          <div className="text-lg font-semibold text-slate-600">{weather.city}</div>
          <div className="flex gap-4 text-sm text-slate-500 mt-1">
            <span>Humidity: {weather.humidity}%</span>
            <span>Wind: {weather.windSpeed} m/s</span>
          </div>
        </div>
      )}
    </div>
  );
}
