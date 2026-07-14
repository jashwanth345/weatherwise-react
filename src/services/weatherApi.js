const getWeatherCondition = (code) => {
  if (code === 0) {
    return {
      condition: "Clear Sky",
      icon: "☀️",
    };
  }

  if (code === 1 || code === 2) {
    return {
      condition: "Partly Cloudy",
      icon: "🌤️",
    };
  }

  if (code === 3) {
    return {
      condition: "Cloudy",
      icon: "☁️",
    };
  }

  if (code >= 45 && code <= 48) {
    return {
      condition: "Foggy",
      icon: "🌫️",
    };
  }

  if (code >= 51 && code <= 67) {
    return {
      condition: "Rainy",
      icon: "🌧️",
    };
  }

  if (code >= 71 && code <= 77) {
    return {
      condition: "Snowy",
      icon: "❄️",
    };
  }

  if (code >= 80 && code <= 82) {
    return {
      condition: "Rain Showers",
      icon: "🌦️",
    };
  }

  if (code >= 95) {
    return {
      condition: "Thunderstorm",
      icon: "⛈️",
    };
  }

  return {
    condition: "Unknown",
    icon: "🌥️",
  };
};

const formatDate = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

const formatShortDate = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
    }
  );
};

const getDay = (date) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      weekday: "short",
    }
  );
};

const addDays = (date, days) => {
  const newDate = new Date(`${date}T00:00:00`);

  newDate.setDate(newDate.getDate() + days);

  return newDate.toLocaleDateString("en-CA");
};

export const getWeather = async (
  city,
  selectedDate
) => {
  const geoUrl =
    `https://geocoding-api.open-meteo.com/v1/search` +
    `?name=${encodeURIComponent(city)}` +
    `&count=10` +
    `&language=en` +
    `&format=json` +
    `&countryCode=IN`;

  const geoResponse = await fetch(geoUrl);

  if (!geoResponse.ok) {
    throw new Error(
      "Unable to search location"
    );
  }

  const geoData = await geoResponse.json();

  if (
    !geoData.results ||
    geoData.results.length === 0
  ) {
    throw new Error(
      "Indian city not found 🇮🇳"
    );
  }

  const location = geoData.results.find(
    (place) => place.country_code === "IN"
  );

  if (!location) {
    throw new Error(
      "Please enter an Indian city 🇮🇳"
    );
  }

  const latitude = location.latitude;
  const longitude = location.longitude;

  const endDate = addDays(selectedDate, 4);

  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,` +
    `apparent_temperature_max,relative_humidity_2m_max,wind_speed_10m_max` +
    `&start_date=${selectedDate}` +
    `&end_date=${endDate}` +
    `&timezone=Asia%2FKolkata`;

  const weatherResponse = await fetch(
    weatherUrl
  );

  if (!weatherResponse.ok) {
    throw new Error(
      "Weather data not available for selected date"
    );
  }

  const data = await weatherResponse.json();

  if (
    !data.daily ||
    data.daily.time.length === 0
  ) {
    throw new Error(
      "Weather data not available"
    );
  }

  const condition = getWeatherCondition(
    data.daily.weather_code[0]
  );

  const weather = {
    name: location.name,

    state: location.admin1 || "India",

    date: data.daily.time[0],

    formattedDate: formatDate(
      data.daily.time[0]
    ),

    maxTemperature:
      data.daily.temperature_2m_max[0],

    minTemperature:
      data.daily.temperature_2m_min[0],

    feelsLike:
      data.daily.apparent_temperature_max[0],

    humidity:
      data.daily.relative_humidity_2m_max[0],

    windSpeed:
      data.daily.wind_speed_10m_max[0],

    condition: condition.condition,

    icon: condition.icon,
  };

  const forecast = data.daily.time.map(
    (date, index) => {
      const forecastCondition =
        getWeatherCondition(
          data.daily.weather_code[index]
        );

      return {
        date,

        day: getDay(date),

        shortDate: formatShortDate(date),

        maxTemperature:
          data.daily.temperature_2m_max[
            index
          ],

        minTemperature:
          data.daily.temperature_2m_min[
            index
          ],

        icon: forecastCondition.icon,

        condition:
          forecastCondition.condition,
      };
    }
  );

  return {
    weather,
    forecast,
  };
};