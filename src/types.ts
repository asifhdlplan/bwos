/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WeatherData {
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  coord?: {
    lat: number;
    lon: number;
  };
  name: string;
  dt: number;
}

export interface ForecastData {
  list: Array<{
    dt: number;
    main: {
      temp: number;
      pressure: number;
      humidity: number;
    };
    weather: Array<{
      main: string;
      description: string;
    }>;
    wind: {
      speed: number;
    };
    pop: number; // Probability of precipitation
    dt_txt: string;
  }>;
  city: {
    name: string;
    country: string;
  };
}

export interface MeteorologistAnalysis {
  liveStatus: string;
  radarSummary: string;
  urgency: 'Low' | 'Medium' | 'High';
  action: string;
  isKalbaishakhiRisk: boolean;
}

export interface WeatherState {
  current: WeatherData | null;
  forecast: ForecastData | null;
  analysis: MeteorologistAnalysis | null;
  loading: boolean;
  error: string | null;
}
