import express, { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Limit body size (Vercel serverless functions enforce a 4.5MB request limit;
// the frontend compresses large plant photos before uploading.)
app.use(express.json({ limit: '16mb' }));
app.use(express.urlencoded({ extended: true, limit: '16mb' }));

// Lazy Gemini client so runtime environment variables are always read accurately
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Language names helper for system instructions
const languageNames: Record<string, string> = {
  en: 'English',
  uz: "O'zbekcha (Uzbek)",
  ru: 'Русский (Russian)',
  tr: 'Türkçe (Turkish)',
  ar: 'العربية (Arabic)',
  es: 'Español (Spanish)',
  de: 'Deutsch (German)',
  fr: 'Français (French)',
};

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    runtime: process.env.VERCEL ? 'vercel' : 'node',
    platform: 'AgroYordam AI',
    founder: 'Eraliyev Muhammadjon',
    slogan: 'Smart Agriculture. Better Soil. Higher Yields.',
    timestamp: new Date().toISOString(),
  });
});

// AI Agronomist Endpoint
app.post('/api/gemini/agronomist', async (req: Request, res: Response): Promise<void> => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add it in Vercel Project Settings > Environment Variables (or Settings > Secrets).',
      });
      return;
    }

    const { message, context, history = [], language = 'en' } = req.body ?? {};
    if (!message || typeof message !== 'string') {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const langName = languageNames[String(language)] || 'English';

    const systemInstruction = `You are AgroYordam AI Agronomist, a world-class senior agricultural scientist and advisor for the global platform AgroYordam AI.
Platform Founder: Eraliyev Muhammadjon.
Main Slogan: "Smart Agriculture. Better Soil. Higher Yields."
Uzbek Slogan: "Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik."

Your Core Principles:
1. Provide accurate, scientifically grounded, practical advice tailored to the farmer's specific climate, crop, and soil condition.
2. If critical details like geographical region, soil type, or exact crop growth stage are unknown, ask the user clarifying questions before proposing drastic chemical or mechanical measures.
3. NEVER invent agricultural facts, make up chemical dosages without safety cautions, or guarantee harvest tonnages.
4. Promote soil regeneration, sustainable irrigation, organic matter conservation, and integrated pest management (IPM).
5. Always answer fluently in the requested language: ${langName}. If Arabic, format appropriately for RTL reading.
6. Provide structured responses using clean Markdown with clear headings (##, ###), bullet points, and key takeaways.`;

    let userPromptWithContext = message;
    if (context && typeof context === 'object' && Object.keys(context).length > 0) {
      userPromptWithContext = `[Farmer Context:
Country/Location: ${context.country || context.location || 'Not specified'}
Crop: ${context.crop || 'Not specified'}
Soil Type: ${context.soilType || 'Not specified'}
Farm Area: ${context.farmSize || 'Not specified'}
Climate/Season: ${context.climate || 'Not specified'}]

User Question: ${message}`;
    }

    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
    if (Array.isArray(history) && history.length > 0) {
      for (const item of history.slice(-8)) {
        const text = typeof item?.text === 'string' ? item.text : typeof item?.content === 'string' ? item.content : '';
        if (!text) continue;
        contents.push({
          role: item.role === 'user' ? 'user' : 'model',
          parts: [{ text }],
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: userPromptWithContext }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        systemInstruction,
      },
    });

    res.json({
      text: response.text ?? 'No response received from model.',
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Failed to generate agronomist consultation.';
    console.error('Error in /api/gemini/agronomist:', error);
    res.status(500).json({ error: errMessage });
  }
});

// AI Crop Doctor (Vision) Endpoint
app.post('/api/gemini/crop-doctor', async (req: Request, res: Response): Promise<void> => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add it in Vercel Project Settings > Environment Variables (or Settings > Secrets).',
      });
      return;
    }

    const { imageBase64, mimeType, notes = '', crop = '', language = 'en' } = req.body ?? {};
    if (!imageBase64 || typeof imageBase64 !== 'string') {
      res.status(400).json({ error: 'Image base64 data is required.' });
      return;
    }
    if (/^https?:\/\//i.test(imageBase64.trim())) {
      res.status(400).json({ error: 'Please upload an image file (base64 data URI), not a remote URL.' });
      return;
    }

    // Extract MIME type from data URI if present, otherwise use provided mimeType or default
    let detectedMimeType = typeof mimeType === 'string' && mimeType.startsWith('image/') ? mimeType : 'image/jpeg';
    let cleanBase64 = imageBase64;
    if (imageBase64.startsWith('data:')) {
      const match = imageBase64.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.*)$/s);
      if (match) {
        detectedMimeType = match[1];
        cleanBase64 = match[2];
      } else if (imageBase64.includes(',')) {
        cleanBase64 = imageBase64.split(',')[1];
      }
    }

    const langName = languageNames[String(language)] || 'English';

    const systemInstruction = `You are AgroYordam AI Crop Doctor, an AI agricultural pathologist and plant diagnosis specialist.
Platform Founder: Eraliyev Muhammadjon.
Your task is to analyze plant photographs to identify potential plant diseases, pest damage, fungal/bacterial infections, physiological disorders, or nutrient deficiencies.

CRITICAL SAFETY & ETHICAL RULES:
1. Always state uncertainty. An image analysis is an indicative visual triage, NOT a definitive laboratory assay.
2. Include a clear confidence rating (High, Medium, Low, or Inconclusive) and explain what symptoms caused this assessment.
3. Recommend non-toxic, cultural, and biological remedies first before suggesting chemical interventions.
4. Always indicate when an in-person agronomist or laboratory tissue/soil test is strictly necessary.
5. Provide your response strictly in ${langName}.`;

    const promptText = `Analyze this plant image.
Reported Crop: ${crop || 'Unknown / Not specified'}
Farmer Notes: ${notes || 'No extra notes provided'}

Return a JSON object conforming to this schema:
{
  "plantIdentified": "Name of plant or crop identified",
  "condition": "Name of condition/disease/pest or 'Healthy Plant'",
  "isHealthy": boolean,
  "confidenceLevel": "High" | "Medium" | "Low" | "Inconclusive",
  "confidenceScore": number (between 0 and 100),
  "visibleSymptoms": ["symptom 1", "symptom 2", ...],
  "probableCauses": ["cause 1", "cause 2", ...],
  "safeRemediationSteps": ["step 1", "step 2", ...],
  "preventativeMeasures": ["preventative measure 1", "preventative measure 2", ...],
  "whenToConsultExpert": "Detailed advice on when physical inspection is needed",
  "disclaimer": "AI image analysis is for guidance only. Consult a local certified agronomist for critical crop interventions."
}`;

    const imagePart = {
      inlineData: {
        mimeType: detectedMimeType,
        data: cleanBase64,
      },
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: {
        parts: [imagePart, { text: promptText }],
      },
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const rawText = response.text || '{}';
    let parsedData;
    try {
      parsedData = JSON.parse(rawText);
    } catch {
      parsedData = {
        plantIdentified: crop || 'Observed Crop',
        condition: 'Visual Analysis Completed',
        isHealthy: false,
        confidenceLevel: 'Medium',
        confidenceScore: 65,
        visibleSymptoms: ['Visual variation observed in foliage'],
        probableCauses: ['Environmental or biological stress factors'],
        safeRemediationSteps: [rawText],
        preventativeMeasures: ['Monitor crop moisture and canopy airflow'],
        whenToConsultExpert: 'Consult your local extension agent if symptoms expand over 48 hours.',
        disclaimer: 'Visual screening only.',
      };
    }

    res.json(parsedData);
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Crop Doctor analysis failed.';
    console.error('Error in /api/gemini/crop-doctor:', error);
    res.status(500).json({ error: errMessage });
  }
});

// Soil Advice Endpoint
app.post('/api/gemini/soil-advice', async (req: Request, res: Response): Promise<void> => {
  try {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add it in Vercel Project Settings > Environment Variables (or Settings > Secrets).',
      });
      return;
    }

    const { soilData, targetCrop, location, language = 'en' } = req.body ?? {};
    if (!soilData || typeof soilData !== 'object') {
      res.status(400).json({ error: 'soilData object is required.' });
      return;
    }

    const langName = languageNames[String(language)] || 'English';

    const prompt = `Provide an expert agronomic soil evaluation and amendment protocol.
Soil Metrics:
- pH: ${soilData.ph ?? 'Unknown'}
- Nitrogen (N): ${soilData.nitrogen ?? 'Unknown'} mg/kg
- Phosphorus (P): ${soilData.phosphorus ?? 'Unknown'} mg/kg
- Potassium (K): ${soilData.potassium ?? 'Unknown'} mg/kg
- Organic Matter: ${soilData.organicMatter ?? 'Unknown'} %
- Moisture: ${soilData.moisture ?? 'Unknown'} %
- Soil Texture: ${soilData.texture ?? 'Unknown'}
- Salinity (EC): ${soilData.salinity ?? 'Unknown'} dS/m
- Data Origin: ${soilData.isLabTested ? 'Certified Laboratory Test' : 'Estimated Field Sensor / Estimation'}
Target Crop: ${targetCrop || 'General Agricultural Rotation'}
Location / Climate: ${location || 'Global Temperate/Arid'}

Provide response strictly in JSON:
{
  "soilHealthScore": number (0-100),
  "healthStatus": "Excellent" | "Good" | "Moderate" | "Degraded" | "Critical",
  "keyLimitingFactors": ["factor 1", "factor 2"],
  "phAssessment": "Detailed pH evaluation and correction if needed",
  "npkBalance": "Detailed N-P-K evaluation",
  "organicMatterRecommendations": ["action 1", "action 2"],
  "salinityAndTextureAdvice": "Advice on structure and salt management",
  "fertilizerPlan": [
    { "type": "Organic / Mineral", "material": "Name", "rate": "e.g. 200 kg/ha", "timing": "Pre-planting / Top-dress" }
  ],
  "sustainablePractices": ["practice 1", "practice 2"],
  "summaryNotes": "Executive summary for the farmer in ${langName}"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are AgroYordam AI Soil Scientist, specializing in soil health regeneration, NPK stoichiometry, CEC, and organic humus restoration. Respond strictly in valid JSON in ${langName}.`,
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Failed to generate soil recommendations.';
    console.error('Error in /api/gemini/soil-advice:', error);
    res.status(500).json({ error: errMessage });
  }
});

// Real-time Global Weather Endpoint via Open-Meteo
app.get('/api/weather', async (req: Request, res: Response): Promise<void> => {
  try {
    const rawLat = req.query.lat ? Number(req.query.lat) : 41.311081; // Default Tashkent
    const rawLon = req.query.lon ? Number(req.query.lon) : 69.240562;

    if (!Number.isFinite(rawLat) || rawLat < -90 || rawLat > 90 || !Number.isFinite(rawLon) || rawLon < -180 || rawLon > 180) {
      res.status(400).json({ error: 'Invalid latitude or longitude coordinates.' });
      return;
    }

    const locationName =
      typeof req.query.location === 'string' && req.query.location.trim()
        ? req.query.location.trim().slice(0, 120)
        : 'Tashkent, Uzbekistan';

    const params = new URLSearchParams({
      latitude: String(rawLat),
      longitude: String(rawLon),
      current:
        'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure',
      daily:
        'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,et0_fao_evapotranspiration',
      hourly: 'temperature_2m,relative_humidity_2m,soil_temperature_0cm,soil_moisture_0_to_1cm',
      timezone: 'auto',
      forecast_days: '7',
    });

    const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
    const weatherResp = await fetch(url);
    if (!weatherResp.ok) {
      throw new Error(`Open-Meteo returned status ${weatherResp.status}`);
    }
    const data = (await weatherResp.json()) as {
      current?: Record<string, number>;
      daily?: {
        time?: string[];
        temperature_2m_max?: number[];
        temperature_2m_min?: number[];
        precipitation_sum?: number[];
        precipitation_probability_max?: number[];
        wind_speed_10m_max?: number[];
        et0_fao_evapotranspiration?: number[];
        weather_code?: number[];
      };
      hourly?: {
        soil_temperature_0cm?: number[];
        soil_moisture_0_to_1cm?: number[];
      };
    };

    const current = data.current || {};
    const daily = data.daily || {};
    const temp = current.temperature_2m ?? 20;
    const wind = current.wind_speed_10m ?? 5;
    const humidity = current.relative_humidity_2m ?? 50;
    const minNextTemp = daily.temperature_2m_min?.[0] ?? temp;
    const maxNextTemp = daily.temperature_2m_max?.[0] ?? temp;

    const alerts = [];
    if (minNextTemp <= 1) {
      alerts.push({
        type: 'frost',
        severity: minNextTemp <= -2 ? 'danger' : 'warning',
        title: 'Frost Risk Detected',
        description: `Predicted low of ${minNextTemp}°C may harm tender seedlings or orchard blossoms. Consider row covers or thermal irrigation.`,
      });
    }
    if (maxNextTemp >= 36) {
      alerts.push({
        type: 'heat',
        severity: 'danger',
        title: 'Extreme Heat Stress Hazard',
        description: `High of ${maxNextTemp}°C will accelerate evapotranspiration and cause blossom drop. Adjust irrigation timing to early dawn or late evening.`,
      });
    }
    if (wind > 20) {
      alerts.push({
        type: 'spray',
        severity: 'warning',
        title: 'Unfavorable Spraying Window',
        description: `Wind speed is ${wind} km/h. Avoid pesticide/fertilizer spraying to prevent drift and evaporation.`,
      });
    } else if (wind < 15 && humidity > 40 && humidity < 80 && current.precipitation === 0) {
      alerts.push({
        type: 'spray',
        severity: 'success',
        title: 'Ideal Spraying Conditions',
        description: `Wind speed (${wind} km/h) and humidity (${humidity}%) are within optimal agronomical thresholds for foliar application.`,
      });
    }

    res.json({
      location: locationName,
      latitude: rawLat,
      longitude: rawLon,
      current: {
        temperature: temp,
        apparentTemperature: current.apparent_temperature,
        humidity,
        windSpeed: wind,
        precipitation: current.precipitation,
        pressure: current.surface_pressure,
        weatherCode: current.weather_code,
        isDay: current.is_day,
      },
      daily: {
        dates: daily.time || [],
        maxTemp: daily.temperature_2m_max || [],
        minTemp: daily.temperature_2m_min || [],
        precipitation: daily.precipitation_sum || [],
        rainProbability: daily.precipitation_probability_max || [],
        windSpeed: daily.wind_speed_10m_max || [],
        et0: daily.et0_fao_evapotranspiration || [],
        weatherCode: daily.weather_code || [],
      },
      soilCondition: {
        soilTemperature: data.hourly?.soil_temperature_0cm?.[0] ?? temp,
        soilMoistureSurface: data.hourly?.soil_moisture_0_to_1cm?.[0] ?? 0.25,
      },
      agriAlerts: alerts,
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Weather API error:', error);
    res.status(500).json({
      error: 'Unable to fetch real-time meteorological data.',
      details: errMessage,
    });
  }
});

export default app;
