const WEATHER_URL = "https://api.openweathermap.org/data/2.5/";

export const weatherUrl = (endpoint, params) =>
  `${WEATHER_URL}${endpoint}?${new URLSearchParams({ appid: import.meta.env.VITE_WEATHER_KEY, units: "metric", lang: "it", ...params })}`;