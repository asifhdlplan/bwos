/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WeatherData, ForecastData } from '../types';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function getCurrentWeather(city: string): Promise<WeatherData> {
  if (!API_KEY) throw new Error('OpenWeather API Key is missing. Please add VITE_OPENWEATHER_API_KEY to your Secrets.');
  
  const response = await fetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)},BD&units=metric&appid=${API_KEY}`);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch current weather');
  }
  return response.json();
}

export async function getForecast(city: string): Promise<ForecastData> {
  if (!API_KEY) throw new Error('OpenWeather API Key is missing. Please add VITE_OPENWEATHER_API_KEY to your Secrets.');

  const response = await fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)},BD&units=metric&appid=${API_KEY}`);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch forecast');
  }
  return response.json();
}

export async function getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  if (!API_KEY) throw new Error('OpenWeather API Key is missing. Please add VITE_OPENWEATHER_API_KEY to your Secrets.');
  
  const response = await fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch weather by coordinates');
  }
  return response.json();
}

export async function getForecastByCoords(lat: number, lon: number): Promise<ForecastData> {
  if (!API_KEY) throw new Error('OpenWeather API Key is missing. Please add VITE_OPENWEATHER_API_KEY to your Secrets.');

  const response = await fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to fetch forecast by coordinates');
  }
  return response.json();
}

export const BANGLADESH_CITIES = [
  'Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Barisal', 'Rangpur', 'Mymensingh',
  'Gazipur', 'Narayanganj', 'Cox\'s Bazar', 'Comilla', 'Brahmanbaria', 'Feni', 'Noakhali',
  'Chandpur', 'Lakshmipur', 'Bogra', 'Pabna', 'Sirajganj', 'Dinajpur', 'Jessore', 'Kushtia',
  'Satkhira', 'Bagerhat', 'Bhola', 'Patuakhali', 'Habiganj', 'Moulvibazar', 'Sunamganj', 
  'Tangail', 'Faridpur'
].sort();
