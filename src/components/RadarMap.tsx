/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Layers, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';

interface RadarMapProps {
  lat?: number;
  lon?: number;
  city?: string;
}

export default function RadarMap({ lat = 23.8103, lon = 90.4125, city = 'Dhaka' }: RadarMapProps) {
  // Windy.com Radar/Thunder Map Iframe
  // We center it on the provided coordinates or Dhaka by default
  const mapUrl = `https://www.rainviewer.com/map.html?loc=${lat},${lon},7&control=1&map=1&type=1&color=1&msl=0`;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers size={14} className="text-blue-500" />
          <h2 className="text-[11px] font-mono uppercase tracking-[0.3em] text-slate-500 italic">Live Atmospheric Radar</h2>
        </div>
        <div className="text-[10px] font-mono text-slate-700 uppercase tracking-widest">
          Active Feed: {city} Region
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative aspect-video md:aspect-[21/9] border border-slate-800 bg-[#121212] rounded-xl overflow-hidden group"
      >
        {/* Iframe for Radar */}
        <iframe
          src={mapUrl}
          className="w-full h-full border-none grayscale-[0.2] contrast-[1.1]"
          allow="geolocation"
          title="Weather Radar"
        />
        
        {/* Overlay for aesthetic */}
        <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-xl shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)]" />
        
        {/* Labels Overlay */}
        <div className="absolute bottom-4 left-4 p-2 bg-[#1a1a1a]/80 backdrop-blur-md border border-slate-700/50 rounded flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">Rain Cells</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">Thunder Activity</span>
          </div>
        </div>

        <button 
          className="absolute top-4 right-4 p-2 bg-[#1a1a1a]/80 backdrop-blur-md border border-slate-700/50 rounded text-slate-400 hover:text-white transition-colors"
          onClick={() => window.open(mapUrl, '_blank')}
        >
          <Maximize2 size={14} />
        </button>
      </motion.div>
      
      <p className="text-[10px] font-mono text-slate-600 text-center uppercase tracking-widest leading-relaxed">
        Radar data provided by RainViewer Engine. Real-time precipitation and electrical discharge tracking.
      </p>
    </div>
  );
}
