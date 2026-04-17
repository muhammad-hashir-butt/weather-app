import React from "react";
import {
  WiHumidity,
  WiStrongWind,
  WiBarometer,
  WiThermometer,
  WiDirectionUp,
} from "react-icons/wi";

const WeatherCard = ({ weather }) => {
  return (
    <div className="mt-8 p-5 max-w-sm mx-auto bg-white/30 backdrop-blur-lg rounded-3xl shadow-xl border border-white/20 animate-pulse-glow transition-all duration-300 hover:scale-105">

      {/* Location */}
      <h2 className="text-2xl font-bold text-center text-white">
        {weather.name}, {weather.sys.country}
      </h2>

      {/* Icon + Temp */}
      <div className="flex justify-center items-center mt-4">
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
          className="w-20 h-20 animate-float drop-shadow-xl"
        />
        <p className="text-5xl font-extrabold text-white ml-4">
          {Math.round(weather.main.temp)}°
        </p>
      </div>

      {/* Description */}
      <p className="text-center text-white capitalize mt-2 text-base font-medium">
        {weather.weather[0].description}
      </p>

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-4 mt-6 text-white">
        <Stat icon={<WiHumidity />} label="Humidity" value={`${weather.main.humidity}%`} />
        <Stat icon={<WiStrongWind />} label="Wind" value={`${weather.wind.speed} m/s`} />
        <Stat icon={<WiBarometer />} label="Pressure" value={`${weather.main.pressure} hPa`} />
        <Stat
          icon={<WiThermometer />}
          label="Feels Like"
          value={`${Math.round(weather.main.feels_like)}°C`}
        />
      </div>

      {/* Lon / Lat Boxes */}
      <div className="grid grid-cols-2 gap-4 mt-4 text-white">
        <Stat
          icon={<WiDirectionUp />}
          label="Longitude"
          value={weather.coord.lon}
        />
        <Stat
          icon={<WiDirectionUp className="rotate-90" />}
          label="Latitude"
          value={weather.coord.lat}
        />
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 bg-white/20 rounded-2xl px-4 py-3 transition hover:bg-white/30">
    <span className="text-3xl">{icon}</span>
    <div>
      <p className="text-xs text-gray-200">{label}</p>
      <p className="font-bold text-lg">{value}</p>
    </div>
  </div>
);

export default WeatherCard;
