// WeatherDisplay — a reusable React component.
// It renders a single card showing city, temperature, and weather.
// The parent (App) decides WHICH location to pass in via props,
// so this component doesn't know (or care) about the full list.
function WeatherDisplay({ city, temperature, weather }) {
  return (
    <div className="weather-display">
      <h2 className="city">{city}</h2>
      <p className="weather-info">
        {temperature} &middot; {weather}
      </p>
    </div>
  );
}

// Expose globally so App.jsx can use it.
window.WeatherDisplay = WeatherDisplay;
