import React from "react";

function WeatherDetails({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <div className="details-grid">
      <div className="detail-card">
        <span className="detail-icon">
          💧
        </span>

        <div>
          <p>Humidity</p>

          <h3>
            {weather.humidity}%
          </h3>
        </div>
      </div>

      <div className="detail-card">
        <span className="detail-icon">
          💨
        </span>

        <div>
          <p>Wind Speed</p>

          <h3>
            {weather.windSpeed} km/h
          </h3>
        </div>
      </div>

      <div className="detail-card">
        <span className="detail-icon">
          🌡️
        </span>

        <div>
          <p>Min Temp</p>

          <h3>
            {weather.minTemperature}°C
          </h3>
        </div>
      </div>

      <div className="detail-card">
        <span className="detail-icon">
          🌡️
        </span>

        <div>
          <p>Max Temp</p>

          <h3>
            {weather.maxTemperature}°C
          </h3>
        </div>
      </div>
    </div>
  );
}

export default WeatherDetails;