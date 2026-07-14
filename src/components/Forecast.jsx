import React from "react";

function Forecast({ forecast }) {
  return (
    <section className="forecast-panel">
      <h2>5 Day Forecast</h2>

      <div className="forecast-grid">
        {forecast.map((day) => (
          <div
            className="forecast-card"
            key={day.date}
          >
            <h3>{day.day}</h3>

            <p className="forecast-date">
              {day.shortDate}
            </p>

            <div className="forecast-icon">
              {day.icon}
            </div>

            <h3>
              {day.maxTemperature}°C
            </h3>

            <p>
              {day.minTemperature}°C
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Forecast;