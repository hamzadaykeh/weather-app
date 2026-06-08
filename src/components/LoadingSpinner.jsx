function LoadingSpinner() {
  return (
    <div className="loading-wrapper">
      <div className="spinner">
        <div className="spinner-ring" />
        <div className="spinner-ring" />
        <div className="spinner-ring" />
      </div>
      <p className="loading-text">Fetching weather data, please wait for the result...</p>
    </div>
  );
}

export default LoadingSpinner;
