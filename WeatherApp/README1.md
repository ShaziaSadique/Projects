# Weather Pro 🌤️

Weather Pro is a weather application built using React that allows users to check current weather conditions and explore a five-day weather forecast for different cities.

The application uses the OpenWeatherMap API to retrieve weather information and presents it through a clean interface with weather statistics and dynamic weather icons.

## Features

- **City Search:** Search for weather information by city name.
- **Location Detection:** Get weather information based on your current geographical location.
- **Current Weather:** View the current temperature and weather conditions.
- **Five-Day Forecast:** Check upcoming weather conditions.
- **Temperature Conversion:** Switch between Celsius and Fahrenheit.
- **Weather Statistics:** View visibility, wind speed, humidity, atmospheric pressure, and feels-like temperature.
- **Sunrise and Sunset:** Check local sunrise and sunset times.
- **Dynamic Weather Icons:** Display icons based on current weather conditions.
- **Loading and Error States:** Provides feedback while fetching data and when requests fail.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build tool |
| Tailwind CSS | Styling and layout |
| Lucide React | Icons |
| OpenWeatherMap API | Weather data |
| Browser Geolocation API | Location detection |

## Project Structure

```text
weatherapp/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── Temperaturetoggle.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── WeatherCard.jsx
│   │   └── WeatherForecast.jsx
│   │
│   ├── hooks/
│   │   └── useWeather.jsx
│   │
│   ├── services/
│   │   └── weatherAPI.js
│   │
│   ├── utils/
│   │   └── weatherUtils.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd weatherapp
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API key

Open `src/services/weatherAPI.js` and replace the placeholder API key:

```javascript
const API_KEY = "YOUR_API_KEY";
```

Get your own API key from [OpenWeatherMap](https://openweathermap.org/api).

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## API Used

Weather Pro uses the OpenWeatherMap API:

- **Current Weather API:** Retrieves current weather conditions.
- **5 Day / 3 Hour Forecast API:** Provides forecast information.
- **Geocoding API:** Helps search for cities and retrieve geographical coordinates.

API documentation: [OpenWeatherMap Documentation](https://openweathermap.org/api)

## Future Improvements

- Add weather-based background changes.
- Improve the city search experience with autocomplete suggestions.
- Add more detailed weather forecasts.
- Add recent search history.

## Author

**Shazia Sadique**
