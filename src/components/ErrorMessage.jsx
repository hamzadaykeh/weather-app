function ErrorMessage({ message }) {
  return (
    <div className="error-card">
      <span className="error-icon">⚠️</span>
      <div>
        <p className="error-title">Oops! Something went wrong, please try again with a valid city name.</p>
        <p className="error-message">{message}</p>
      </div>
    </div>
  );
}

export default ErrorMessage;
