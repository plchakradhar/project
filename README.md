# Classic Weather Report

A premium, real-time weather application built with React, Vite, and OpenWeatherMap API.

## Features
- **Real-Time Weather**: Current temperature, conditions, wind, humidity, and more.
- **5-Day Forecast**: Interactive chart visualizing temperature trends.
- **City Comparison**: Compare weather conditions between two cities side-by-side.
- **Search History**: Quickly access your recently searched cities.
- **Premium Design**: Glassmorphism UI with dynamic responsive layouts.
- **Unit Conversion**: Toggle between Celsius and Fahrenheit.

## Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Configure API Key**
    - Create a `.env` file in the root directory.
    - Add your OpenWeatherMap API key:
      ```
      VITE_OPENWEATHER_API_KEY=your_api_key_here
      ```
    - Alternatively, for testing, you can directly replace the placeholder in `src/services/weatherService.js`.

3.  **Run Locally**
    ```bash
    npm run dev
    ```

## Tech Stack
- React + Vite
- Recharts (Visualization)
- Lucide React (Icons)
- Axios (API Client)
