import { Calendar, Droplets } from "lucide-react";
import React from "react";

function WeatherForecast({ forecast, unit }) {

  const convertTemp = (temp) => {
    return Math.round(
      unit === "C" ? temp : (temp * 9) / 5 + 32
    );
  };

  // Group forecast data by date
  const dailyForecast = {};

  forecast.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    if (!dailyForecast[date]) {
      dailyForecast[date] = {
        items: [],
        minTemp: item.main.temp_min,
        maxTemp: item.main.temp_max,
      };
    }

    dailyForecast[date].items.push(item);

    dailyForecast[date].minTemp = Math.min(
      dailyForecast[date].minTemp,
      item.main.temp_min
    );

    dailyForecast[date].maxTemp = Math.max(
      dailyForecast[date].maxTemp,
      item.main.temp_max
    );
  });

  // Select one forecast entry closest to midday for each day
  const days = Object.entries(dailyForecast)
    .slice(0, 5)
    .map(([date, data]) => {
      const midday = data.items.reduce((closest, item) => {
        const hour = new Date(
          item.dt_txt.replace(" ", "T") + "Z"
        ).getUTCHours();

        const closestHour = new Date(
          closest.dt_txt.replace(" ", "T") + "Z"
        ).getUTCHours();

        return Math.abs(hour - 12) < Math.abs(closestHour - 12)
          ? item
          : closest;
      });

      return {
        date,
        weather: midday,
        minTemp: data.minTemp,
        maxTemp: data.maxTemp,
      };
    });

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

      <div className="flex items-center space-x-3 mb-8">
        <div className="p-2 bg-white/10 rounded-full">
          <Calendar className="w-6 h-6 text-white/80" />
        </div>

        <h2 className="text-2xl font-bold text-white">
          5 Day Forecast
        </h2>
      </div>

      <div className="space-y-4">

        {days.map((day) => (

          <div
            key={day.date}
            className="flex items-center justify-between p-5 bg-white/5 backdrop-blur-sm rounded-2xl hover:bg-white/10 transition-all duration-300 group border border-white/10"
          >

            <div className="flex items-center space-x-5 flex-1">

              <div className="text-white/90 group-hover:text-white transition-all transform group-hover:scale-110 duration-300">
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather.weather[0].icon}@2x.png`}
                  alt={day.weather.weather[0].description}
                  className="w-12 h-12"
                />
              </div>

              <div className="flex-1">

                <div className="text-white font-semibold text-lg">
                  {new Date(day.date + "T12:00:00").toLocaleDateString(
                    "en-US",
                    { weekday: "short" }
                  )}
                </div>

                <div className="text-white/70 text-sm capitalize font-medium">
                  {day.weather.weather[0].description}
                </div>

              </div>
            </div>

            <div className="flex items-center space-x-6">

              <div className="flex items-center space-x-2 text-white/60">
                <Droplets className="w-4 h-4 text-blue-300" />

                <span className="text-sm font-medium">
                  {day.weather.main.humidity}%
                </span>
              </div>

              <div className="text-white font-bold text-xl">
                {convertTemp(day.maxTemp)}°{unit}
              </div>

              <div className="text-white/60 text-sm font-medium">
                {convertTemp(day.minTemp)}°{unit}
              </div>

            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default WeatherForecast;