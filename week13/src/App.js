import { useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend } from "chart.js";
Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

const API_KEY = "d60cd0ce8b9c1d11942565bedd4a4dba"; // get from openweathermap.org

export default function App() {
  const [city, setCity]       = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [error, setError]     = useState("");

  async function fetchWeather() {
    try {
      const r1 = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      const d1 = await r1.json();
      if (d1.cod !== 200) { setError("City not found!"); return; }
      setWeather(d1);
      setError("");

      const r2 = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
      const d2 = await r2.json();
      setForecast(d2.list.filter((_, i) => i % 8 === 0)); // 1 per day
    } catch {
      setError("Something went wrong!");
    }
  }

  const chartData = {
    labels: forecast.map(f => f.dt_txt.split(" ")[0]),
    datasets: [{
      label: "Temperature (°C)",
      data: forecast.map(f => f.main.temp),
      borderColor: "tomato",
      backgroundColor: "rgba(255,99,71,0.2)",
      tension: 0.4,
      fill: true
    }]
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif", padding: 20 }}>
      <h2>Weather App</h2>
      <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter city" style={inp} />
      <button onClick={fetchWeather} style={btn}>Search</button>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ background: "#f0f0f0", padding: 15, borderRadius: 8, margin: "20px 0" }}>
          <h3>{weather.name}, {weather.sys.country}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Feels Like: {weather.main.feels_like}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Condition: {weather.weather[0].description}</p>
          <p>Wind: {weather.wind.speed} m/s</p>
        </div>
      )}

      {forecast.length > 0 && (
        <div>
          <h3>5-Day Forecast</h3>
          <Line data={chartData} />
        </div>
      )}
    </div>
  );
}

const inp = { padding: 8, width: "70%", marginRight: 8, borderRadius: 4, border: "1px solid #ccc" };
const btn = { padding: "8px 16px", background: "#333", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" };