/**
 * @copyright 2026 Akshat Mishra
 * @license Apache-2.0 
 */

/**
 * Node Modules
 */
import axios from "axios";

export const openWeatherApi = axios.create({
  baseURL : "https://api.openweathermap.org",
  params : {
    appid: import.meta.env.VITE_OPENWEATHER_API
  },
});