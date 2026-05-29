"use client";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import ForecastChart from "@/components/ForecastChart";
import { useWeather } from "@/hooks/useWeather";

export default function Home() {
  const { weather, forecast, loading, error, search } = useWeather();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-900 flex flex-col items-center px-4 py-16 gap-8">
      <h1 className="text-4xl font-bold text-white tracking-tight">Weather Dashboard</h1>
      <SearchBar onSearch={search} />

      {loading && <p className="text-white/70 animate-pulse">Loading...</p>}
      {error && <p className="text-red-300">{error}</p>}
      {weather && <WeatherCard data={weather} />}
      {forecast.length > 0 && <ForecastChart data={forecast} />}

      {!weather && !loading && (
        <p className="text-white/40 mt-8">Search for a city to see the weather</p>
      )}
    </main>
  );
}
