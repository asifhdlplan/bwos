/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { MeteorologistAnalysis, WeatherData, ForecastData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeWeather(current: WeatherData, forecast: ForecastData): Promise<MeteorologistAnalysis> {
  const prompt = `
    Act as the "BD Weather Intelligence Engine." Your goal is to provide hyper-localized, plain-language weather analysis for Bangladesh, specifically focusing on rain intensity and thunderstorm risk.

    MISSION:
    Analyze the provided JSON weather data to give a "Nowcast" (short-term forecast) that feels like a human expert looking at the map.

    CONTEXT FOR BANGLADESH:
    - Recognize regional names (e.g., Sylhet, Chattogram, Dhaka, Rajshahi, Rangpur).
    - Understand monsoon patterns (heavy continuous rain) vs. Kalbaishakhi (sudden, violent thunderstorms).
    - Identify "Thunderstorm" risk when humidity is >80% and pressure is falling.
    - Regional hotspots: Sylhet (high rain), Coastal areas (cyclonic activity), and North-West (heat/thunder).

    CURRENT WEATHER DATA:
    - City: ${current.name}
    - Temperature: ${current.main.temp}°C
    - Condition: ${current.weather[0].main} (${current.weather[0].description})
    - Wind Speed: ${current.wind.speed} m/s
    - Humidity: ${current.main.humidity}%
    - Pressure: ${current.main.pressure} hPa

    FORECAST DATA:
    ${forecast.list.slice(0, 5).map(f => `- ${f.dt_txt}: ${f.weather[0].main}, Prob: ${Math.round(f.pop * 100)}%, Wind: ${f.wind.speed}m/s`).join('\n')}

    OUTPUT STRUCTURE:
    1. LIVE STATUS: Clear, concise status (e.g., Intense Storm, Light Drizzle, Clear Skies).
    2. RADAR SUMMARY: 1 sentence explaining the atmospheric movement or cloud build-up.
    3. URGENCY: Low, Medium, or High.
    4. ACTION: Specific, practical advice for the people of ${current.name} or surrounding region.

    TONE: Professional, urgent during storms, but calm and clear. No "AI-style" fluff.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            liveStatus: {
              type: Type.STRING,
              description: "Current localized weather status (e.g., Intense Storm)."
            },
            radarSummary: {
              type: Type.STRING,
              description: "1-sentence atmospheric movement summary."
            },
            urgency: {
              type: Type.STRING,
              enum: ['Low', 'Medium', 'High'],
              description: "Current urgency level."
            },
            action: {
              type: Type.STRING,
              description: "Specific practical advice."
            },
            isKalbaishakhiRisk: {
              type: Type.BOOLEAN,
              description: "Whether specific Nor'wester conditions are detected."
            }
          },
          required: ['liveStatus', 'radarSummary', 'urgency', 'action', 'isKalbaishakhiRisk']
        }
      }
    });

    const analysisText = response.text || '{}';
    // Remove markdown code blocks if present
    const cleanJson = analysisText.replace(/```json\n?|```/g, '').trim();
    return JSON.parse(cleanJson) as MeteorologistAnalysis;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Meteorological AI engine failed to analyze patterns. This usually happens due to temporary API limits or missing Gemini keys.");
  }
}
