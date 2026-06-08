function CurrentWeather({ data, city }) {
  const getLocalTime = () => {
    const localMs = Date.now() + (data.timezone * 1000);
    const localDate = new Date(localMs);
    return localDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC"
    });
  };

  
  const getLocalDate = () => {
    const localMs = Date.now() + (data.timezone * 1000);
    const localDate = new Date(localMs);
    return localDate.toLocaleDateString("en-US", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });
  };


  const getTempColor = (temp) => {
    if (temp <= 0) return "temp-freezing";
    if (temp <= 10) return "temp-cold";
    if (temp <= 20) return "temp-mild";
    if (temp <= 30) return "temp-warm";
    return "temp-hot";
  };

  
  const feelsLikeDiff = () => {
    const diff = data.main.feels_like - data.main.temp;
    if (diff < -3) return "Feels much colder";
    if (diff < -1) return "Feels colder";
    if (diff > 3) return "Feels much warmer";
    if (diff > 1) return "Feels warmer";
    return "Feels about right";
  };

  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  
  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);

  return (
    <div className="current-weather">
      
      <div className="city-row">
        <span className="pin-icon">📍</span>
        <div>
          <h1 className="city-name">{city}</h1>
          <p className="city-country">{data.sys.country}</p>
        </div>
      </div>

      <div className="local-time">
        <span className="time-value">{getLocalTime()}</span>
        <span className="date-value">{getLocalDate()}</span>
      </div>

      
      <div className="temp-row">
        <img
          src={iconUrl}
          alt={data.weather[0].description}
          className="weather-icon-main"
        />
        <span className={`temperature ${getTempColor(temp)}`}>
          {temp}°<span className="degree-unit">C</span>
        </span>
      </div>

     
      <p className="condition-label">
        {data.weather[0].description.charAt(0).toUpperCase() +
          data.weather[0].description.slice(1)}
      </p>

     
      <p className="feels-like">
        {feelsLikeDiff()} · {feelsLike}°C
      </p>

   
      <div className="high-low">
        <span className="high">↑ {Math.round(data.main.temp_max)}°</span>
        <span className="divider">|</span>
        <span className="low">↓ {Math.round(data.main.temp_min)}°</span>
      </div>
    </div>
  );
}

export default CurrentWeather;
