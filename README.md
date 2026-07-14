# 🌦️ WeatherWise

<div align="center">

### 🇮🇳 A Modern Indian Weather Forecast Web Application

**Search. Select a Date. Explore the Weather.**

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Open Meteo](https://img.shields.io/badge/API-Open--Meteo-2F80ED?style=for-the-badge&logo=cloud&logoColor=white)

<br />

[🚀 Live Demo](https://weatherwise-react-five.vercel.app/) •
[✨ Features](#-features) •
[🛠️ Tech Stack](#️-tech-stack) •
[⚙️ Installation](#️-installation) •
[📂 Structure](#-project-structure)

</div>

---

## 🌤️ About WeatherWise

**WeatherWise** is a modern and responsive weather forecast web application built using **React.js**.

The application allows users to search for an **Indian city**, select a **forecast date from the calendar**, and view detailed weather information through a clean, premium **glassmorphism-inspired dashboard**.

WeatherWise uses the **Open-Meteo API** to retrieve location and weather forecast data.

The project focuses on combining **real-world API integration**, **React state management**, **component-based architecture**, and a modern user interface.

---

## ✨ Features

🔍 **Indian City Search**  
Search weather information for cities across India.

📅 **Date-Based Weather Forecast**  
Select an available forecast date directly from the calendar.

🌡️ **Temperature Information**  
View maximum and minimum temperature data.

💧 **Humidity Details**  
Displays humidity information for the selected location and date.

💨 **Wind Speed**  
View forecast wind speed in `km/h`.

🌤️ **Weather Conditions**  
Displays weather conditions such as Clear Sky, Cloudy, Rainy, Foggy, and Thunderstorm.

🌡️ **Feels Like Temperature**  
Shows the apparent temperature for a better understanding of weather conditions.

📆 **5-Day Forecast**  
Explore weather information for five consecutive forecast days.

🇮🇳 **India-Focused Search**  
Location search is restricted to Indian locations.

🪟 **Glassmorphism UI**  
Modern glass-style cards with blur effects and transparent backgrounds.

📱 **Responsive Design**  
Optimized for desktop, tablet, and mobile layouts.

⚡ **Fast Performance**  
Built with React and Vite for a fast development and production experience.

---

## 🖥️ Application Preview

<div align="center">

### WeatherWise Dashboard 🌦️

> Search for an Indian city, select a date, and instantly explore the weather forecast.

<br />

<!-- Add your WeatherWise screenshot here -->

`Add project screenshot: public/weatherwise-preview.png`

<br />

</div>

---

## 🔄 How WeatherWise Works

```text
User Opens WeatherWise
          │
          ▼
Enter Indian City
          │
          ▼
Select Forecast Date
          │
          ▼
Click "Get Weather"
          │
          ▼
Open-Meteo Geocoding API
          │
          ▼
City → Latitude + Longitude
          │
          ▼
Open-Meteo Forecast API
          │
          ▼
Weather Data Received
          │
          ▼
React State Updated
          │
          ▼
Weather Dashboard + 5 Day Forecast
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ React.js | Frontend development |
| 🟨 JavaScript ES6+ | Application logic |
| 🎨 CSS3 | Styling and responsive design |
| ⚡ Vite | Development and build tool |
| 🌦️ Open-Meteo API | Weather forecast data |
| 📍 Geocoding API | City coordinate lookup |
| 🌐 Fetch API | HTTP API requests |
| 🐙 Git & GitHub | Version control |
| ▲ Vercel | Web application deployment |

---

## 🧠 React Concepts Used

The WeatherWise project demonstrates several important React concepts:

- Functional Components
- `useState`
- `useEffect`
- Props
- Event Handling
- Conditional Rendering
- Form Handling
- Async / Await
- Fetch API
- Array Mapping
- Component Reusability
- State-Based UI Updates

---

## 📂 Project Structure

```text
weatherwise-react/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── WeatherDetails.jsx
│   │   └── Forecast.jsx
│   │
│   ├── services/
│   │   └── weatherApi.js
│   │
│   ├── App.jsx
│   ├── global.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## 🌐 API Integration

WeatherWise uses the **Open-Meteo API**.

### 📍 Geocoding API

The Geocoding API converts a city name into geographical coordinates.

```text
City Name
    ↓
Latitude
    +
Longitude
```

Example:

```text
Tirupati
    ↓
Latitude: 13.x
Longitude: 79.x
```

### 🌦️ Weather Forecast API

The latitude and longitude are used to retrieve weather forecast data.

WeatherWise processes weather information including:

```text
Weather Code
Maximum Temperature
Minimum Temperature
Apparent Temperature
Relative Humidity
Wind Speed
```

The weather code is converted into a readable condition and icon.

Example:

```text
Weather Code
     ↓
Weather Condition
     ↓
Weather Icon

0
↓
Clear Sky
↓
☀️
```

---

## ⚙️ Installation

Follow these steps to run WeatherWise locally.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/jashwanth345/weatherwise-react.git
```

### 2️⃣ Open the Project

```bash
cd weatherwise-react
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start the Development Server

```bash
npm run dev
```

### 5️⃣ Open in Browser

Vite will display a local development address in the terminal.

```text
http://localhost:5173
```

---

## 🏗️ Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 🚀 Live Demo

<div align="center">

### 🌦️ Experience WeatherWise Live

Search for an Indian city, select a forecast date, and explore real-time weather information.

<br />

### 🚀 [Launch WeatherWise](https://weatherwise-react-five.vercel.app/)

<br />

**Live Application:** https://weatherwise-react-five.vercel.app/

</div>
---

## 🎯 Project Goals

The main goals of WeatherWise are:

- Build a real-world React application
- Understand API integration
- Practice React Hooks
- Work with asynchronous JavaScript
- Implement component-based architecture
- Handle dynamic API data
- Build a modern weather dashboard
- Create a responsive glassmorphism interface
- Deploy a React application to production

---

## 🔮 Future Enhancements

Future versions of WeatherWise may include:

- 📍 Current location weather using Geolocation API
- 🔎 City search suggestions
- 🌅 Sunrise and sunset information
- 🌧️ Rain probability
- 🕐 Hourly weather forecast
- 🗺️ Interactive weather map
- 🌙 Dark and light themes
- ⭐ Favourite city support
- 📊 Weather charts
- 🎨 Dynamic backgrounds based on weather conditions
- 🌐 Multi-language support

---

## 👨‍💻 Developer

<div align="center">

### Valluru Jashwanth

**Aspiring Java Full Stack Developer | AI & ML Student**

Passionate about building modern web applications, exploring software development, and creating practical projects using real-world technologies.

<br />

[![GitHub](https://img.shields.io/badge/GitHub-jashwanth345-181717?style=for-the-badge&logo=github)](https://github.com/jashwanth345)

</div>

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

If you have an idea to improve WeatherWise:

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Commit your improvements
5. Push the branch
6. Create a Pull Request

---

## ⭐ Support

If you like **WeatherWise**, consider giving the repository a ⭐.

Your support motivates me to build and share more projects.

---

<div align="center">

### 🌦️ WeatherWise

**Built with React.js ⚛️ | Powered by Weather Data 🌤️ | Made with ❤️ by Valluru Jashwanth**

© 2026 WeatherWise

</div>
