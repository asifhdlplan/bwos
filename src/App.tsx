/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { BANGLADESH_CITIES, getCurrentWeather, getForecast, getWeatherByCoords, getForecastByCoords } from './services/weatherService';
import { analyzeWeather } from './services/geminiService';
import { WeatherState } from './types';
import WeatherInfo from './components/WeatherInfo';
import RainThunderAlert from './components/RainThunderAlert';
import RadarMap from './components/RadarMap';
import Logo from './components/Logo';
import { Search, MapPin, Loader2, CloudLightning, RefreshCw, AlertCircle, Crosshair, Facebook, Instagram, Github, Twitter, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedCity, setSelectedCity] = useState('Dhaka');
  const [isMyLocation, setIsMyLocation] = useState(false);
  const [status, setStatus] = useState<string>('Initializing Station...');
  const [state, setState] = useState<WeatherState>({
    current: null,
    forecast: null,
    analysis: null,
    loading: false,
    error: null,
  });

  const fetchData = useCallback(async (location: string | { lat: number; lon: number }) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      setStatus('Connecting to OpenWeather Grid...');
      
      let current;
      let forecast;

      if (typeof location === 'string') {
        current = await getCurrentWeather(location);
        forecast = await getForecast(location);
      } else {
        current = await getWeatherByCoords(location.lat, location.lon);
        forecast = await getForecastByCoords(location.lat, location.lon);
      }
      
      setStatus('Consulting AI Meteorologist...');
      const analysis = await analyzeWeather(current, forecast);
      
      setStatus('Finalizing Data Display...');
      setState({
        current,
        forecast,
        analysis,
        loading: false,
        error: null,
      });
    } catch (err) {
      console.error('Fetch Error:', err);
      let errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      
      if (errorMessage.includes('401') || errorMessage.toLowerCase().includes('invalid api key')) {
        errorMessage = 'Invalid OpenWeather API Key. Please update VITE_OPENWEATHER_API_KEY in the Secrets panel.';
      }
      
      setState(prev => ({ 
        ...prev, 
        loading: false, 
        error: errorMessage
      }));
    } finally {
      setStatus('');
    }
  }, []);

  useEffect(() => {
    fetchData(selectedCity);
  }, []);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = e.target.value;
    setSelectedCity(city);
    setIsMyLocation(false);
    fetchData(city);
  };

  const handleMyLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));
    setStatus('Detecting Coordinates...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsMyLocation(true);
        fetchData({ lat: position.coords.latitude, lon: position.coords.longitude });
      },
      (error) => {
        setState(prev => ({ ...prev, loading: false, error: `Geolocation Error: ${error.message}` }));
      }
    );
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-slate-200 selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-slate-900/20 blur-[100px]" />
        {state.analysis?.thunderAlert === 'Severe - Take Cover' && (
          <div className="absolute inset-0 bg-red-900/5 transition-colors duration-1000" />
        )}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 text-blue-500 font-mono text-sm tracking-widest uppercase">
              <Logo className="w-8 h-8" />
              <span>BD Weather Intelligence Engine</span>
            </div>
            <h1 id="app-title" className="text-5xl md:text-7xl font-bold tracking-tighter text-white">
              BWOS<span className="text-blue-500">.</span>
            </h1>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 2, repeat: Infinity, repeatType: 'reverse' }}
              className="text-xs font-bold tracking-widest uppercase bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x"
            >
              Created by Asif
            </motion.div>
            <p className="text-slate-500 max-w-xs text-sm leading-relaxed uppercase tracking-tight mt-2">
              Official Observation System. Hyper-localized atmospheric "Nowcasting".
            </p>
          </div>

          <div className="w-full md:w-auto flex flex-col gap-2">
            <label className="text-[10px] uppercase font-mono tracking-widest text-slate-600">Station Location</label>
            <div className="flex gap-2">
              <div className="relative group flex-grow md:w-64">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={16} />
                <select 
                  value={isMyLocation ? 'current' : selectedCity}
                  onChange={handleCityChange}
                  className="w-full bg-[#151515] border border-slate-800 rounded-none py-3 pl-10 pr-4 text-white appearance-none cursor-pointer focus:outline-none focus:border-blue-500 transition-all font-mono text-sm"
                >
                  {isMyLocation && <option value="current">Current Location</option>}
                  {BANGLADESH_CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-700 pointer-events-none" size={14} />
              </div>
              <button 
                onClick={handleMyLocation}
                className={`p-3 border transition-colors ${isMyLocation ? 'bg-blue-600 border-blue-500 text-white' : 'bg-[#151515] border-slate-800 text-slate-400 hover:text-white'}`}
                title="Use Current Location"
              >
                <Crosshair size={20} />
              </button>
            </div>
          </div>
        </header>

        <main className="space-y-8">
          <AnimatePresence mode="wait">
            {state.loading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-24 gap-4"
              >
                <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">{status || 'Synchronizing Local Station Data...'}</div>
              </motion.div>
            ) : state.error ? (
              <motion.div 
                key="error"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 border border-red-500/30 bg-red-500/5 rounded-lg flex flex-col items-center gap-4 text-center"
              >
                <AlertCircle className="w-12 h-12 text-red-500" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white uppercase tracking-tight">Data Access Restricted</h3>
                  <p className="text-slate-400 max-w-sm mx-auto">
                    {state.error.includes('Key') 
                      ? 'OpenWeather API Key is missing or invalid. Please check your system configuration.'
                      : `Error communicating with weather grid: ${state.error}`}
                  </p>
                </div>
                <button 
                  onClick={() => fetchData(selectedCity)}
                  className="mt-4 px-6 py-2 bg-[#151515] border border-slate-800 text-xs uppercase tracking-widest hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  <RefreshCw size={14} />
                  Retry Sync
                </button>
              </motion.div>
            ) : state.current && state.analysis ? (
              <motion.div 
                key="content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 gap-8"
              >
                {/* Weather Highlights */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-[11px] font-mono uppercase tracking-[0.3em] text-slate-500">Current Conditions</h2>
                    <div className="text-[10px] font-mono text-slate-700">Ref: {state.current.name} UTC {new Date(state.current.dt * 1000).toLocaleTimeString()}</div>
                  </div>
                  <div className="flex flex-col gap-[1px] border border-slate-800 bg-slate-800 overflow-hidden shadow-2xl shadow-blue-500/5">
                    <div className="bg-[#121212] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <div className="text-8xl md:text-9xl font-bold tracking-tighter text-white mb-2 leading-none">
                          {Math.round(state.current.main.temp)}<span className="text-slate-700">°</span>
                        </div>
                        <div className="text-lg md:text-xl text-slate-400 uppercase tracking-tighter font-medium underline underline-offset-8 decoration-blue-500/50">
                          {state.current.weather[0].description}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center md:items-end gap-2">
                        <img 
                          src={`https://openweathermap.org/img/wn/${state.current.weather[0].icon}@4x.png`} 
                          alt="Weather Icon"
                          className="w-32 h-32 md:w-48 md:h-48 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                        />
                        <div className="text-xs font-mono text-slate-600 uppercase tracking-widest">Atmospheric Visual Rendering</div>
                      </div>
                    </div>
                    <WeatherInfo data={state.current} />
                  </div>
                </section>

                {/* Live Radar Map */}
                <section>
                  <RadarMap 
                    lat={state.current.coord?.lat} 
                    lon={state.current.coord?.lon} 
                    city={state.current.name} 
                  />
                </section>

                {/* AI Analysis Section */}
                <section className="bg-[#121212] border border-slate-800/50 p-6 md:p-10 rounded-2xl">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <h2 className="text-[11px] font-mono uppercase tracking-[0.3em] text-slate-500 italic">Senior Meteorologist Analysis</h2>
                  </div>
                  <RainThunderAlert analysis={state.analysis} />
                </section>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </main>

        <footer className="mt-24 pt-8 border-t border-slate-900 flex flex-col items-center gap-8 text-[10px] uppercase font-mono tracking-widest text-slate-700">
          <div className="flex flex-col md:flex-row justify-between w-full items-center gap-4">
            <div className="flex items-center gap-4">
              <Logo className="w-6 h-6" />
              <div>&copy; 2026-27 BWOS - Bangladesh Weather Observation System</div>
            </div>
            <div className="flex items-center gap-6">
              <span>Powered by Gemini AI</span>
              <span>OpenWeather Grid System</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6 pb-12">
            <a href="https://facebook.com/asif.j30" target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="https://instagram.com/resetasif" target="_blank" rel="noreferrer" className="hover:text-pink-500 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://github.com/asifhdlplan" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href="https://x.com/mdasifjahan" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
            <a href="https://linkedin.com/in/mdasifjahan" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
