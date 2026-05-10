/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Ring */}
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" className="text-blue-500/20" />
      <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" className="text-blue-500/40" />
      
      {/* Simplified Bangladesh Map Outline (Abstract) */}
      <path 
        d="M45 30C48 28 52 28 55 30C58 32 60 35 58 38C56 41 53 42 50 45C47 48 48 52 50 55C52 58 55 60 58 65C61 70 60 75 55 78C50 81 45 80 40 78C35 76 33 72 35 68C37 64 40 62 42 58C44 54 42 50 40 47C38 44 35 42 37 38C39 34 42 32 45 30Z" 
        fill="currentColor" 
        className="text-green-600/30" 
      />
      
      {/* Cloud */}
      <path 
        d="M35 55C35 48 42 42 50 42C58 42 65 48 65 55C65 56 64.9 57 64.8 58C68 58 70 60 70 63C70 67 67 70 63 70H37C33 70 30 67 30 63C30 60 32 58 35.2 58C35.1 57 35 56 35 55Z" 
        fill="currentColor" 
        className="text-slate-400" 
      />
      
      {/* Lightning Bolt */}
      <path 
        d="M52 35L42 55H50L45 75L58 48H50L55 35H52Z" 
        fill="currentColor" 
        className="text-yellow-400" 
      >
        <animate 
          attributeName="opacity" 
          values="1;0.5;1" 
          dur="2s" 
          repeatCount="indefinite" 
        />
      </path>
    </svg>
  );
}
