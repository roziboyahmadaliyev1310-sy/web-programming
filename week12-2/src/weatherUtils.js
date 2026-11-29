export const DEFAULT_CITY = {
  name: 'Seoul',
  country: 'South Korea',
  latitude: 37.5665,
  longitude: 126.978,
  timezone: 'Asia/Seoul',
};

export function describeWeather(code) {
  if (code === 0) return { label: 'Clear sky', icon: '☀️' };
  if ([1, 2].includes(code)) return { label: 'Mostly clear', icon: '🌤️' };
  if (code === 3) return { label: 'Overcast', icon: '☁️' };
  if ([45, 48].includes(code)) return { label: 'Fog', icon: '🌫️' };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: 'Drizzle', icon: '🌦️' };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: 'Rain', icon: '🌧️' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snow', icon: '❄️' };
  if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: '⛈️' };
  return { label: 'Unknown conditions', icon: '🌡️' };
}

export function displayTemperature(value, fahrenheit) {
  const converted = fahrenheit ? value * 9 / 5 + 32 : value;
  return `${Math.round(converted)}°${fahrenheit ? 'F' : 'C'}`;
}

export async function geocodeCity(name, signal) {
  const params = new URLSearchParams({ name, count: '1', language: 'en', format: 'json' });
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`, { signal });
  if (!response.ok) throw new Error(`City search returned ${response.status}.`);
  const result = await response.json();
  const match = result.results?.[0];
  if (!match) throw new Error('No matching city found. Try another city name.');
  return {
    name: match.name,
    country: match.country || match.country_code || '',
    latitude: match.latitude,
    longitude: match.longitude,
    timezone: match.timezone || 'auto',
  };
}
