import axios from "axios";
import { WeatherData, ForecastItem } from "@/types/weather";

const BASE = "https://api.openweathermap.org/data/2.5";
const KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

export async function getCurrentWeather(city: string): Promise<WeatherData> {
  const { data } = await axios.get(`${BASE}/weather`, {
    params: { q: city, appid: KEY, units: "metric" },
  });
  return {
    city: data.name,
    country: data.sys.country,
    temp: data.main.temp,
    feels_like: data.main.feels_like,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    dt: data.dt,
  };
}

export async function getForecast(city: string): Promise<ForecastItem[]> {
  const { data } = await axios.get(`${BASE}/forecast`, {
    params: { q: city, appid: KEY, units: "metric", cnt: 40 },
  });
  return data.list
    .filter((_: unknown, i: number) => i % 8 === 0)
    .slice(0, 5)
    .map((item: any) => ({
      dt: item.dt,
      temp: item.main.temp,
      temp_min: item.main.temp_min,
      temp_max: item.main.temp_max,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
    }));
}
