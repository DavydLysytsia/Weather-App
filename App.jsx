// Root App component.
// Holds:
//   - the full static list of locations (passed down from locations.js)
//   - the current search text (held in React state)
// It filters the list based on the search and renders one
// <WeatherDisplay /> per matching city.
const { useState } = React;
const WeatherDisplay = window.WeatherDisplay;

function App() {
  // useState is how functional React components remember values between renders.
  const [search, setSearch] = useState("");

  // Filter the list based on the search text (case-insensitive).
  const filtered = window.LOCATIONS.filter((loc) =>
    loc.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="title">🌤 Weather App</h1>
      <p>Search for a city to see its current weather.</p>

      <input
        type="text"
        className="search-input"
        placeholder="Search for a city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="no-results">No cities match "{search}".</p>
      ) : (
        // Loop over the filtered list and render a WeatherDisplay for each.
        filtered.map((loc) => (
          <WeatherDisplay
            key={loc.city}
            city={loc.city}
            temperature={loc.temperature}
            weather={loc.weather}
          />
        ))
      )}
    </div>
  );
}

// Mount the App into the #root div defined in index.html.
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
