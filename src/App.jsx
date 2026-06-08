import { useState, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import WeeklyForecast from "./components/WeeklyForecast";
import WeatherDetails from "./components/WeatherDetails";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";


const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("");


  const handleSearch = useCallback(async (searchCity) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);
    setForecastData(null); 

    try {
      const weatherResponse = await fetch(
        `${URL}/weather?q=${searchCity}&appid=${API_KEY}&units=metric`
      );

      if (!weatherResponse.ok) {
        throw new Error(
          ResultOfW.status === 404
            ? `City "${searchCity}" not found. Check the spelling and try again.`
            : "Something went wrong. Please try again."
        );
      }

      const weather = await weatherResponse.json(); 

      const forecastResponse = await fetch(
        `${URL}/forecast?q=${searchCity}&appid=${API_KEY}&units=metric`
      );
      if (!forecastResponse.ok) {
        throw new Error("Could not load forecast data. Please try again.");
      }
      const forecast = await forecastResponse.json();

      
      setWeatherData(weather);
      setForecastData(forecast);
      setCity(weather.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); 
    }
  }, []); 

  const getBackgroundClass = () => {
    if (!weatherData) return "bg-default";
    const main = weatherData.weather[0].main.toLowerCase();
    if (main.includes("clear")) return "bg-clear";
    if (main.includes("cloud")) return "bg-cloudy";
    if (main.includes("rain") || main.includes("drizzle")) return "bg-rain";
    if (main.includes("snow")) return "bg-snow";
    if (main.includes("thunder")) return "bg-thunder";
    if (main.includes("mist") || main.includes("fog")) return "bg-mist";
    return "bg-default";
  };

  return (
    <div className={`app ${getBackgroundClass()}`}>
      
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="app-container">
        
        <header className="app-header">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">SKYCAST</span>
          </div>
          <p className="logo-sub">The Real time weather intelligence</p>
        </header>

        
        <SearchBar onSearch={handleSearch} loading={loading} />

        
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

       
        {weatherData && !error && (
          <div className="weather-grid">
            
            <div className="panel-left">
              <CurrentWeather data={weatherData} city={city} />
              <WeatherDetails data={weatherData} />
            </div>
            
            <div className="panel-right">
              <WeeklyForecast data={forecastData} />
            </div>
          </div>
        )}

        
        {!weatherData && !loading && !error && (
          <div className="empty-state">
            <div className="empty-icon">⛅</div>
            <p>Search for any city to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
