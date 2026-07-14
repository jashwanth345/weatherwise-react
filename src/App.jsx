import React, { useEffect, useState } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDetails";
import Forecast from "./components/Forecast";

import { getWeather } from "./services/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async (city, date) => {
    try {
      setLoading(true);
      setError("");

      const data = await getWeather(city, date);

      setWeather(data.weather);
      setForecast(data.forecast);
    } catch (error) {
      setWeather(null);
      setForecast([]);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const today = new Date().toLocaleDateString("en-CA");

    searchWeather("Tirupati", today);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>
          WeatherWise <span>🌥️</span>
        </h1>

        <p>Indian Weather Forecast</p>
      </header>

      <main className="main-content">
        <section className="weather-panel">
          {loading && (
            <p className="message">
              Loading weather...
            </p>
          )}

          {error && (
            <p className="error">
              {error}
            </p>
          )}

          {weather && !loading && (
            <>
              <p className="current-title">
                Selected Weather
              </p>

              <h2 className="location">
                📍 {weather.name}, {weather.state}
              </h2>

              <p className="weather-date">
                {weather.formattedDate}
              </p>

              <div className="weather-content">
                <WeatherCard weather={weather} />

                <WeatherDetails weather={weather} />
              </div>
            </>
          )}

          <SearchBar onSearch={searchWeather} />
        </section>

        {forecast.length > 0 && (
          <Forecast forecast={forecast} />
        )}
      </main>

      <footer>
        © 2026 WeatherWise. All rights reserved.
      </footer>
    </div>
  );
}

export default App;