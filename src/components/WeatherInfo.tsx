/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CloudRain, CloudLightning, Wind, Thermometer, Droplets, Navigation } from 'lucide-react';
import { WeatherData } from '../types';

interface WeatherStatProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const WeatherStat = ({ icon, label, value }: WeatherStatProps) => (
  <div className="flex flex-col gap-1 p-3 border-r border-slate-800 last:border-r-0">
    <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wider font-mono">
      {icon}
      <span>{label}</span>
    </div>
    <div className="text-xl font-mono text-white tracking-tight">
      {value}
    </div>
  </div>
);

export default function WeatherInfo({ data }: { data: WeatherData }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 border border-slate-800 bg-[#1a1a1a]/50 backdrop-blur-sm">
      <WeatherStat 
        icon={<Thermometer size={14} />} 
        label="Temperature" 
        value={`${Math.round(data.main.temp)}°C`} 
      />
      <WeatherStat 
        icon={<CloudRain size={14} />} 
        label="Humidity" 
        value={`${data.main.humidity}%`} 
      />
      <WeatherStat 
        icon={<Wind size={14} />} 
        label="Wind Speed" 
        value={`${data.wind.speed} m/s`} 
      />
      <WeatherStat 
        icon={<Navigation size={14} />} 
        label="Pressure" 
        value={`${data.main.pressure} hPa`} 
      />
    </div>
  );
}
