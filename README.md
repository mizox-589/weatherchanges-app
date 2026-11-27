# WeatherChanges — Real-Time Weather & Forecast Web App

A responsive React.js weather application that displays current conditions, hourly forecasts, and multi-day weather predictions using the OpenWeatherMap API and browser geolocation.

## Problem Statement

Users need a fast, clean interface to check local weather conditions automatically as well as search forecasts for any city worldwide, with clear visual highlights and light/dark theme support.

## Key Features

- **Automatic Geolocation:** Detects the user's current position on startup via the Browser Geolocation API to load local weather and forecasts.
- **City Search:** Search real-time weather and multi-day forecasts for any city worldwide.
- **Today & Weekly Views:** Switch between today's hourly forecast (`WeatherOfToday`) and multi-day forecast (`WeatherOfWeek`).
- **Weather Highlights:** Displays max/min temperature, humidity, wind speed, pressure, and sunrise/sunset times.
- **Light & Dark Mode:** Built-in theme toggle for comfortable viewing.
- **PWA Support:** Includes a web app manifest (`public/manifest.json`) and service worker registration (`src/serviceWorkerRegistration.js`).

## Tech Stack

- **Frontend:** React 18, Create React App (`react-scripts` 5)
- **Styling & Icons:** Bootstrap 5, FontAwesome (`@fortawesome/react-fontawesome`), custom CSS
- **API:** OpenWeatherMap REST API (`/data/2.5/weather` and `/data/2.5/forecast`)

## Project Structure

```text
weatherchanges/
├── public/
│   ├── index.html
│   ├── manifest.json
│   ├── sw.js
│   └── ... (weather/theme assets)
├── src/
│   ├── App.js                       # Root state, geolocation, OpenWeatherMap API calls
│   ├── SideBar.js                   # Current weather summary & city search
│   ├── MainContent.js               # Today/Week tabs, theme switch & highlights
│   ├── WeatherOfToday.js            # Hourly forecast cards
│   ├── WeatherOfWeek.js             # Multi-day forecast cards
│   ├── DateJours.js                 # Date & day formatting component
│   ├── serviceWorkerRegistration.js # PWA service worker registration
│   └── index.js
├── .env.example
├── .gitignore
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16+
- An [OpenWeatherMap](https://openweathermap.org/api) API key (free tier supported)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mizox-589/weatherchanges-app.git
   cd weatherchanges-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Add your OpenWeatherMap API key in `.env`:
   ```env
   REACT_APP_OPENWEATHER_API_KEY=your_openweathermap_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Contributors

- **Siham** — Initial Create React App setup (`b8a0580`)
- **Hamza (`mizox-589`)** — Weather components, OpenWeatherMap integration, documentation, and environment security configuration

## License

Academic / personal portfolio project.
