SkyCast Weather App 🌤️
A real-time weather web application built with React.js, powered by the OpenWeatherMap API. Search any city in the world and instantly get current weather conditions and a 5-day forecast.
Live Preview

Run locally with npm start — see setup instructions below.


Features

-City Search with popular city quick-select pills
-Current Weather — temperature, condition, feels like, high/low
-5-Day Forecast with visual temperature bars
-Detailed Stats — humidity, wind speed & direction, pressure, visibility
-Sunrise & Sunset times in the city's local timezone
-Local City Time calculated from API timezone offset
-Dynamic Backgrounds that change based on weather conditions
-Error Handling for invalid cities and network failures
-Loading Spinner while fetching data
-Fully Responsive — works on mobile and desktop


🗂️ Project Structure
weather-app/
├── public/
│   └── index.html              # HTML shell React mounts into
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Search input + city suggestion pills
│   │   ├── CurrentWeather.jsx  # Main weather card (temp, icon, time)
│   │   ├── WeatherDetails.jsx  # Humidity, wind, pressure, visibility
│   │   ├── WeeklyForecast.jsx  # 5-day forecast cards
│   │   ├── LoadingSpinner.jsx  # Animated spinner during API calls
│   │   └── ErrorMessage.jsx    # Error display card
│   ├── App.jsx                 # Root component — owns all state & API logic
│   ├── App.css                 # All styling (glassmorphism + animations)
│   ├── index.css               # Base body/root styles
│   └── index.js                # Entry point — mounts React into the DOM
└── package.json                # Project config & dependencies

How It Works
Data Flow
User types city → SearchBar calls App's handler
→ App fetches from OpenWeatherMap API (2 calls)
→ State updates → React re-renders
→ CurrentWeather + WeatherDetails + WeeklyForecast all receive new data as props
API Endpoints Used
EndpointPurpose/weather?q={city}Current weather (temp, humidity, wind, etc.)/forecast?q={city}40 data points over 5 days (every 3 hours)
Key Technical Decisions

useState — manages weather data, loading state, and error state
useCallback — memoizes the fetch function to avoid unnecessary re-renders
async/await — clean asynchronous API calls with full error handling
try/catch/finally — handles city-not-found (404) and network errors gracefully
Noon filtering — from 40 forecast entries, picks the 12:00:00 reading per day for accuracy


Getting Started
Prerequisites

Node.js installed
Free API key from openweathermap.org

Installation
bash# 1. Clone the repository
git clone https://github.com/hamzadaykeh/weather-app.git

# 2. Navigate into the project
cd weather-app

# 3. Install dependencies
npm install

# 4. Add your API key
# Open src/App.jsx and replace on line 11:
const MyAPI = "YOUR_API_KEY_HERE";

# 5. Start the development server
npm start
The app will open at http://localhost:3000

🛠️ Built With
TechnologyPurposeReact 18UI frameworkOpenWeatherMap APIWeather data sourceCSS3 (Glassmorphism)Styling & animationsGoogle Fonts (Syne + DM Sans)Typography

📸 Components Overview
App.jsx — The Brain
Owns all state. Makes both API calls. Passes data down to children via props. Handles all errors.
SearchBar.jsx — The Input
Controlled input with city suggestions. Calls parent's search handler on submit or Enter key.
CurrentWeather.jsx — The Hero Card
Displays temperature with colour coding, weather icon, local city time, and feels-like comparison.
WeatherDetails.jsx — The Stats Panel
Six detail cards: humidity, wind (with compass direction), pressure, visibility, sunrise, sunset.
WeeklyForecast.jsx — The 5-Day Panel
Filters API's 40 entries down to one per day (noon reading). Shows relative temperature bars.

Author
Hamza Daykeh

GitHub: @hamzadaykeh


License
This project was built as part of the JusTech Internship Program — React Challenge Part 2.
