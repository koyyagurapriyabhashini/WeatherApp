import React, { useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const API_KEY = "7ed7c92b81bbc33a85287e1dbf4141c5";

function App() {
  const [city, setCity] = useState("Hyderabad");
  const [current, setCurrent] = useState(null);
  const [chartData, setChartData] = useState(null);

  const getWeather = async () => {
    try {
      // Current Weather
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setCurrent(res.data);

      // 5-day forecast (FREE API instead of historical)
      const forecast = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );

      const labels = forecast.data.list.slice(0, 8).map(item =>
        new Date(item.dt * 1000).getHours() + ":00"
      );

      const temps = forecast.data.list.slice(0, 8).map(item =>
        item.main.temp
      );

      setChartData({
        labels,
        datasets: [
          {
            label: "Temp (°C)",
            data: temps,
            borderColor: "blue",
          }
        ]
      });

    } catch (err) {
      alert("Error fetching data");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Simple Weather App</h2>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Search</button>

      {current && (
        <div>
          <h3>{current.name}</h3>
          <p>Temp: {current.main.temp} °C</p>
          <p>{current.weather[0].description}</p>
        </div>
      )}

      {chartData && (
        <div style={{ width: "500px", margin: "auto" }}>
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}

export default App;
