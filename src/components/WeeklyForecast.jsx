function WeeklyForecast({ data }) {
  
  const getDailyForecasts = () => {
    
    const grouped = {};
    data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0]; // "2025-06-05 12:00:00" → "2025-06-05"
      if (!grouped[date]) grouped[date] = [];
      grouped[date].push(item);
    });

    
    return Object.entries(grouped)
      .slice(0, 5) // at most 5 days
      .map(([date, items]) => {
        const noon = items.find((i) => i.dt_txt.includes("12:00:00"));
        return noon || items[Math.floor(items.length / 2)];
      });
  };

  
  const getDayName = (unixSeconds) => {
    const date = new Date(unixSeconds * 1000); 
    const today = new Date();

    
    if (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth()
    ) {
      return "Today";
    }

    
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  
  const dailyForecasts = getDailyForecasts();
  const allTemps = dailyForecasts.map((d) => d.main.temp);
  const minTemp = Math.min(...allTemps); 
  const maxTemp = Math.max(...allTemps);
  const range = maxTemp - minTemp || 1; 

  const getTempBarWidth = (temp) => {
    return Math.round(((temp - minTemp) / range) * 70 + 30); 
  };


  return (
    <div className="weekly-forecast">
      <h3 className="section-title">5-Day Forecast</h3>
      <div className="forecast-list">
        {dailyForecasts.map((day, index) => {
          const temp = Math.round(day.main.temp);
          const iconUrl = `https://openweathermap.org/img/wn/${day.weather[0].icon}.png`;
          const barWidth = getTempBarWidth(day.main.temp);

          return (
            
            <div
              key={day.dt}
              className="forecast-card"
              
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              
              <span className="forecast-day">{getDayName(day.dt)}</span>

             
              <img
                src={iconUrl}
                alt={day.weather[0].description}
                className="forecast-icon"
              />

             
              <span className="forecast-condition">
                {day.weather[0].main}
              </span>

              
              <div className="forecast-temp-row">
                <div className="temp-bar-track">
                  <div
                    className="temp-bar-fill"
                    style={{ width: `${barWidth}%` }} 
                  />
                </div>
                <span className="forecast-temp">{temp}°</span>
              </div>

              
              <div className="forecast-range">
                <span className="f-high">↑{Math.round(day.main.temp_max)}°</span>
                <span className="f-low">↓{Math.round(day.main.temp_min)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WeeklyForecast;
