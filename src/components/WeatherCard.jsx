import React from "react";

function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <div className="weather-main">
      <div className="main-weather-icon">
        {weather.icon}
      </div>

      <h1 className="temperature">
        {weather.maxTemperature}°C
      </h1>

      <h3 className="condition">
        {weather.condition}
      </h3>

      <p className="feels-like">
        Feels like {weather.feelsLike}°C
      </p>
    </div>
  );
}

export default WeatherCard;