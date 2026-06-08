function WeatherDetails({ data }) {
  const formatTime = (unixSeconds) => {
    const localMs = (unixSeconds + data.timezone) * 1000;
    const date = new Date(localMs);
    return date.toUTCString().slice(17, 22);
  };

  const getWindDirection = (deg) => {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const index = Math.round(deg / 45) % 8;
    return dirs[index];
  };

  const getPressureLabel = (hPa) => {
    if (hPa < 1000) return "Low";
    if (hPa < 1020) return "Normal";
    return "High";
  };

  const visibilityKm = data.visibility / 1000


  const details = [
    {
      icon: "💧",
      label: "Humidity",
      value: `${data.main.humidity}%`,
      sub: data.main.humidity > 70 ? "High" : data.main.humidity < 40 ? "Low" : "Comfortable",
    },
    {
      icon: "💨",
      label: "Wind",
      value: `${Math.round(data.wind.speed)} m/s`,
      sub: getWindDirection(data.wind.deg),
    },
    {
      icon: "🌡️",
      label: "Pressure",
      value: `${data.main.pressure} hPa`,
      sub: getPressureLabel(data.main.pressure),
    },
    {
      icon: "👁️",
      label: "Visibility",
      value: `${visibilityKm.toFixed(1)} km`,
      sub: visibilityKm >= 10 ? "Clear" : visibilityKm >= 5 ? "Moderate" : "Poor",
    },
    {
      icon: "🌅",
      label: "Sunrise",
      value: formatTime(data.sys.sunrise),
      sub: "Local time",
    },
    {
      icon: "🌇",
      label: "Sunset",
      value: formatTime(data.sys.sunset),
      sub: "Local time",
    },
  ];

  return (
    <div className="weather-details">
      <h3 className="section-title">Details</h3>
      <div className="details-grid">
        
        {details.map((detail) => (
          <div key={detail.label} className="detail-card">
            <span className="detail-icon">{detail.icon}</span>
            <span className="detail-label">{detail.label}</span>
            <span className="detail-value">{detail.value}</span>
            <span className="detail-sub">{detail.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherDetails;
