import { useEffect, useRef, useState } from 'react';
import Search from '../search';

const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
// This key is visible to anyone who opens the site or the repo.
const API_KEY = 'e248b1d6c2dbd2510762e0677d1f3994';
const DEFAULT_CITY = 'London';

async function getWeather(city) {
  const params = new URLSearchParams({ q: city, units: 'metric', appid: API_KEY });
  let response;
  try {
    response = await fetch(`${API_URL}?${params}`);
  } catch {
    throw new Error('Could not connect. Check your internet connection.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    if (response.status === 404) throw new Error('City not found. Check the spelling.');
    throw new Error(data?.message || 'Could not load the weather. Try again.');
  }
  return data;
}

function getCurrentDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Weather() {
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  // Only the newest request may update the screen.
  const latestRequest = useRef(0);

  function loadWeather(city) {
    const requestId = ++latestRequest.current;

    return getWeather(city)
      .then((data) => {
        if (requestId !== latestRequest.current) return;
        setWeatherData(data);
        setError('');
      })
      .catch((err) => {
        if (requestId !== latestRequest.current) return;
        setWeatherData(null);
        setError(err.message);
      })
      .finally(() => {
        if (requestId === latestRequest.current) setLoading(false);
      });
  }

  function handleSearch() {
    const city = search.trim();
    if (!city) {
      latestRequest.current += 1;
      setLoading(false);
      setWeatherData(null);
      setError('Please enter a city name.');
      return;
    }
    setLoading(true);
    setError('');
    loadWeather(city);
  }

  useEffect(() => {
    loadWeather(DEFAULT_CITY);
  }, []);

  const condition = weatherData?.weather?.[0];
  const temperature = weatherData?.main?.temp;

  return (
    <div>
      <Search search={search} setSearch={setSearch} handleSearch={handleSearch} />

      {loading && <div className="loading">Loading...</div>}
      {!loading && error && <p className="error" role="alert">{error}</p>}

      {!loading && weatherData && (
        <div>
          <h2 className="city-name">
            {weatherData.name}, <span>{weatherData.sys?.country}</span>
          </h2>
          <div className="date">{getCurrentDate()}</div>
          <div className="temp">
            {temperature === undefined ? '--' : Math.round(temperature)}
            <span className="deg">°C</span>
          </div>

          {condition && (
            <>
              <img
                className="weather-icon"
                src={`https://openweathermap.org/img/wn/${condition.icon}@2x.png`}
                alt={condition.description}
                width="100"
                height="100"
              />
              <p className="description">{condition.description}</p>
            </>
          )}

          <div className="weather-info">
            <div>
              <p className="value">{weatherData.wind?.speed ?? '--'} m/s</p>
              <p>Wind Speed</p>
            </div>
            <div>
              <p className="value">{weatherData.main?.humidity ?? '--'}%</p>
              <p>Humidity</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
