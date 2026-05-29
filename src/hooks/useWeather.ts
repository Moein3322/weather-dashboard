import { useState, useCallback } from "react";
import { WeatherData, ForecastItem } from "@/types/weather";
import { getCurrentWeather, getForecast } from "@/lib/weather";

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (city: string) => {
    setLoading(true);
    setError(null);
    try {
      const [w, f] = await Promise.all([getCurrentWeather(city), getForecast(city)]);
      setWeather(w);
      setForecast(f);
    } catch {
      setError("City not found. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, forecast, loading, error, search };
}
