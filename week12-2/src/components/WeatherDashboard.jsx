import { useEffect, useState } from 'react';
import SourceCode from './SourceCode.jsx';
import { useAbortableRequest } from '../useAbortableRequest.js';
import { DEFAULT_CITY, describeWeather, displayTemperature, geocodeCity } from '../weatherUtils.js';
import componentSource from './WeatherDashboard.jsx?raw';
import utilitySource from '../weatherUtils.js?raw';
import abortSource from '../useAbortableRequest.js?raw';

function dayName(isoDate) {
  return new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'UTC' })
    .format(new Date(`${isoDate}T12:00:00Z`));
}

export default function WeatherDashboard() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [query, setQuery] = useState('Seoul, South Korea');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [fahrenheit, setFahrenheit] = useState(false);
  const makeController = useAbortableRequest();

  useEffect(() => {
    const controller = makeController();
    const { signal } = controller;
    async function loadWeather() {
      setLoading(true);
      setError('');
      const params = new URLSearchParams({
        latitude: String(city.latitude),
        longitude: String(city.longitude),
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min',
        timezone: city.timezone || 'auto',
        forecast_days: '7',
      });
      try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
        if (!response.ok) throw new Error(`Weather service returned ${response.status}.`);
        const result = await response.json();
        setWeather(result);
      } catch (requestError) {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'Could not load weather data. Please try again.');
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
    loadWeather();
    return () => controller.abort();
  }, [city, makeController]);

  async function searchCity(event) {
    event.preventDefault();
    const name = query.trim();
    if (!name) return;
    const controller = makeController();
    setNotice('Searching for a city…');
    setError('');
    try {
      const nextCity = await geocodeCity(name, controller.signal);
      setCity(nextCity);
      setQuery(`${nextCity.name}${nextCity.country ? `, ${nextCity.country}` : ''}`);
      setNotice('');
    } catch (requestError) {
      if (requestError.name === 'AbortError') return;
      setError(requestError.message || 'City search failed.');
      setNotice('');
    }
  }

  function useMyLocation() {
    setNotice('Requesting your location…');
    if (!navigator.geolocation) {
      setNotice('Location is unavailable in this browser. Your current city is unchanged.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setCity({ name: 'Your location', country: '', latitude: coords.latitude, longitude: coords.longitude, timezone: 'auto' });
        setQuery('Your location');
        setNotice('');
      },
      () => setNotice('Could not access your location. Your current city is unchanged.'),
      { timeout: 10000, maximumAge: 300000 },
    );
  }

  const current = weather?.current;
  const condition = current ? describeWeather(current.weather_code) : null;
  const weatherFiles = [
    { label: 'WeatherDashboard.jsx', source: componentSource },
    { label: 'Geocoding & WMO Mapping', source: utilitySource },
    { label: 'AbortController Pattern', source: abortSource },
  ];

  return (
    <div className="task-stack">
      <section className="panel weather-panel">
        <div className="panel-heading"><div><p className="kicker">SEOUL WEATHER</p><h2>{city.name}{city.country ? `, ${city.country}` : ''}</h2></div><span className="eyebrow-pill">Open-Meteo · live</span></div>
        <form className="search-row" onSubmit={searchCity}>
          <label className="sr-only" htmlFor="city-search">Search city</label>
          <input id="city-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search city" />
          <button className="button primary" type="submit">Search city</button>
          <button className="button" type="button" onClick={useMyLocation}>Use my location</button>
          <button className="unit-switch" type="button" aria-pressed={fahrenheit} onClick={() => setFahrenheit(value => !value)}>{fahrenheit ? '°F' : '°C'} <span>/</span> {fahrenheit ? '°C' : '°F'}</button>
        </form>
        {notice && <p className="notice" role="status">{notice}</p>}
        {error && <p className="message error" role="alert">{error}</p>}
        {loading && <p className="message" role="status">Loading current conditions and seven-day forecast…</p>}
        {!loading && !error && current && <>
          <div className="weather-current">
            <div className="weather-condition"><span className="weather-icon" aria-hidden="true">{condition.icon}</span><span className="condition-badge">{condition.label}</span><strong>{displayTemperature(current.temperature_2m, fahrenheit)}</strong><span className="secondary">Feels like {displayTemperature(current.apparent_temperature, fahrenheit)}</span></div>
            <div className="weather-metrics">
              <Metric label="Wind" value={`${Math.round(current.wind_speed_10m)} km/h`} />
              <Metric label="Humidity" value={`${current.relative_humidity_2m}%`} />
              <Metric label="Precipitation" value={`${current.precipitation} mm`} />
              <Metric label="WMO code" value={current.weather_code} />
            </div>
          </div>
          <div className="forecast-heading"><h3>7-day forecast</h3><span className="secondary">{weather.timezone}</span></div>
          <div className="forecast-grid">{weather.daily.time.map((date, index) => {
            const dailyCondition = describeWeather(weather.daily.weather_code[index]);
            return <article className="forecast-card" key={date}><span>{dayName(date)}</span><span className="forecast-icon" aria-hidden="true">{dailyCondition.icon}</span><span className="secondary">{dailyCondition.label}</span><strong>{displayTemperature(weather.daily.temperature_2m_max[index], fahrenheit)}</strong><span className="secondary">Low {displayTemperature(weather.daily.temperature_2m_min[index], fahrenheit)}</span></article>;
          })}</div>
        </>}
      </section>
      <SourceCode files={weatherFiles} />
    </div>
  );
}

function Metric({ label, value }) {
  return <div className="metric"><span className="secondary">{label}</span><strong>{value}</strong></div>;
}
