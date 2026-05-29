import { WeatherData } from "@/types/weather";

export default function WeatherCard({ data }: { data: WeatherData }) {
  return (
    <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-white w-full max-w-md">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold">{data.city}, {data.country}</h2>
          <p className="capitalize text-white/70 mt-1">{data.description}</p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${data.icon}@2x.png`}
          alt={data.description}
          width={64}
          height={64}/>
      </div>
      <p className="text-6xl font-thin mt-4">{Math.round(data.temp)}°C</p>
      <div className="grid grid-cols-3 gap-4 mt-6 text-sm text-white/80">
        <div>
          <p className="text-white/50">Feels like</p>
          <p className="font-medium">{Math.round(data.feels_like)}°C</p>
        </div>
        <div>
          <p className="text-white/50">Humidity</p>
          <p className="font-medium">{data.humidity}%</p>
        </div>
        <div>
          <p className="text-white/50">Wind</p>
          <p className="font-medium">{data.wind_speed} m/s</p>
        </div>
      </div>
    </div>
  );
}
