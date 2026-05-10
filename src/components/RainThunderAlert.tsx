/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertTriangle, CloudRain, Zap, CheckCircle2, Navigation } from 'lucide-react';
import { MeteorologistAnalysis } from '../types';
import { motion } from 'motion/react';

interface AlertProps {
  analysis: MeteorologistAnalysis;
}

export default function RainThunderAlert({ analysis }: AlertProps) {
  const getUrgencyStyles = (level: string) => {
    switch (level) {
      case 'High': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'Medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/50';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Live Status */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 border border-slate-800 bg-[#1a1a1a]/40 rounded-lg flex items-start gap-4"
        >
          <div className="p-2 bg-blue-500/10 rounded-full">
            <CloudRain className="text-blue-400" size={24} />
          </div>
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest text-slate-500 mb-1">Live Status</h4>
            <div className="text-lg font-medium text-white">{analysis.liveStatus}</div>
          </div>
        </motion.div>

        {/* Urgency Alert */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`p-4 border rounded-lg flex items-start gap-4 ${getUrgencyStyles(analysis.urgency)}`}
        >
          <div className="p-2 bg-current opacity-10 rounded-full">
            <Zap size={24} />
          </div>
          <div>
            <h4 className="text-xs uppercase font-mono tracking-widest opacity-70 mb-1">Urgency Level</h4>
            <div className="text-lg font-medium">{analysis.urgency}</div>
          </div>
        </motion.div>
      </div>

      {/* Radar Summary */}
      <div className="p-4 border border-slate-800 bg-[#1a1a1a]/60 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <Navigation size={14} className="text-blue-500" />
          <h4 className="text-xs uppercase font-mono tracking-widest text-slate-500">Radar Intelligence Summary</h4>
        </div>
        <p className="text-slate-200 font-mono text-sm leading-relaxed tracking-tight">
          {analysis.radarSummary}
        </p>
      </div>

      {/* Kalbaishakhi Warning */}
      {analysis.isKalbaishakhiRisk && (
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-4 bg-orange-600 border border-orange-400 text-white rounded-lg flex items-center gap-4 shadow-lg shadow-orange-900/20"
        >
          <AlertTriangle className="animate-pulse" />
          <span className="font-bold tracking-tight uppercase italic">Kalbaishakhi Risk: Sudden High Winds Detected</span>
        </motion.div>
      )}

      {/* ACTION Advisory */}
      <div className="space-y-4">
        <div className={`p-6 rounded border-l-4 ${analysis.urgency === 'High' ? 'bg-red-500/5 border-red-500' : 'bg-blue-500/5 border-blue-500'}`}>
          <div className="flex items-center gap-2 mb-3">
             <CheckCircle2 size={16} className={analysis.urgency === 'High' ? 'text-red-400' : 'text-blue-400'} />
             <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-bold">Protocol / Advisory</h4>
          </div>
          <p className="text-slate-300 text-base leading-relaxed font-medium">
            {analysis.action}
          </p>
        </div>
      </div>
    </div>
  );
}
