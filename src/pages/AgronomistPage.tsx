import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  User,
  Bot,
  Copy,
  BookmarkPlus,
  RefreshCw,
  Globe,
  MapPin,
  Sprout,
  TestTube,
  CloudSun,
  AlertTriangle,
  Check,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { storageService } from '../services/storageService';
import { PageId } from '../types';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export const AgronomistPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const { t, language } = useLanguage();

  // Farmer's Context Inputs
  const [country, setCountry] = useState('Uzbekistan / Central Asia');
  const [crop, setCrop] = useState('Wheat & Cotton');
  const [soilType, setSoilType] = useState('Loam / Calcareous');
  const [climate, setClimate] = useState('Arid / Continental (Hot summer, cold winter)');

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Chat History
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm0',
      role: 'model',
      text: `Hello! I am **AgroYordam AI Agronomist**, your dedicated global agricultural consultant.

I am here to help you evaluate:
- Crop rotation strategies and variety selection
- Soil fertility, N-P-K nutrient calculations, and pH management
- Non-chemical biological pest control (IPM)
- Sustainable irrigation scheduling

*Please confirm or update your regional context on the left so my recommendations reflect your specific soil and climate conditions.*`,
      timestamp: 'Just now',
    },
  ]);

  const quickPrompts = [
    'How do I safely balance soil pH on calcareous clay loam?',
    'What is the optimal crop rotation between cotton and winter wheat?',
    'How can I calculate the basal N-P-K fertilizer rate for open-field tomatoes?',
    'What are the best biological remedies for spider mites and aphids?',
  ];

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage.trim();
    if (!textToSend || isLoading) return;

    const userMsg: Message = {
      id: 'usr_' + Date.now(),
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/agronomist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          context: {
            country,
            crop,
            soilType,
            climate,
          },
          history: messages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
          language,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server error');
      }

      const data = await response.json();
      const modelMsg: Message = {
        id: 'bot_' + Date.now(),
        role: 'model',
        text: data.text || 'No response generated.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      console.error('Agronomist API error:', err);
      const errorMsg: Message = {
        id: 'bot_err_' + Date.now(),
        role: 'model',
        text: `⚠️ **Service Notice:** Unable to reach AI Agronomist service (${err.message || 'Check connection'}). If you are developing locally, please ensure \`GEMINI_API_KEY\` is configured in your Secrets panel.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveToDashboard = (text: string) => {
    storageService.saveAdvice({
      title: 'Agronomist Consultation: ' + (crop || 'General'),
      crop,
      source: 'agronomist',
      content: text,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Title Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span>Interactive AI Agronomist</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          {t.agronomist.title}
        </h1>
        <p className="text-sm text-zinc-600 mt-1 max-w-2xl">
          {t.agronomist.subtitle}
        </p>
      </div>

      {/* Main Grid: Context Sidebar + Chat Window */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left: Agronomic Context Form */}
        <div className="lg:col-span-1 space-y-4">
          <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider border-b border-zinc-100 pb-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Farm Field Context</span>
            </div>

            {/* Country / Location */}
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {t.agronomist.locationPrompt}
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="e.g. Uzbekistan, Fergana Valley"
                className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-zinc-50"
              />
            </div>

            {/* Crop */}
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {t.agronomist.cropPrompt}
              </label>
              <input
                type="text"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                placeholder="e.g. Cotton, Winter Wheat, Tomatoes"
                className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-zinc-50"
              />
            </div>

            {/* Soil Type */}
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {t.agronomist.soilPrompt}
              </label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-zinc-50 cursor-pointer"
              >
                <option value="Loam / Calcareous">Loam (Neutral/Calcareous)</option>
                <option value="Sandy Loam">Sandy Loam (Light, high drainage)</option>
                <option value="Clay / Heavy Silt">Clay (Heavy, moisture retentive)</option>
                <option value="Saline Soil (EC > 2 dS/m)">Saline Soil (Salt-affected)</option>
                <option value="Acidic Soil (pH < 6.0)">Acidic Soil (Leached)</option>
              </select>
            </div>

            {/* Climate */}
            <div>
              <label className="text-xs font-semibold text-zinc-700 block mb-1">
                {t.agronomist.climatePrompt}
              </label>
              <input
                type="text"
                value={climate}
                onChange={(e) => setClimate(e.target.value)}
                placeholder="e.g. Arid, Temperate, Mediterranean"
                className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-zinc-50"
              />
            </div>

            <div className="pt-2 text-[11px] text-zinc-500 italic">
              Context is injected into prompt instructions to eliminate generic advice.
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-3">
            <div className="text-xs font-bold text-emerald-900 uppercase tracking-wider">
              {t.agronomist.quickPromptsTitle}
            </div>
            <div className="space-y-2">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qp)}
                  className="w-full text-left p-2.5 rounded-xl bg-white hover:bg-emerald-100 text-[11px] font-medium text-emerald-950 border border-emerald-200/60 transition-colors shadow-2xs cursor-pointer"
                >
                  {qp}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive Chat Area */}
        <div className="lg:col-span-3 flex flex-col h-[700px] bg-white rounded-2xl border border-emerald-100 shadow-sm overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 bg-emerald-900 text-white flex items-center justify-between border-b border-emerald-800">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="font-bold text-sm">AgroYordam AI Consultant</h3>
                <span className="text-[11px] text-emerald-300">
                  Model: Gemini 3.8 Flash • Context-Aware Agronomy
                </span>
              </div>
            </div>

            <div className="text-xs text-emerald-200 hidden sm:block">
              Language: <span className="font-bold uppercase">{language}</span>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-zinc-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  msg.role === 'user' ? 'ml-auto justify-end' : 'mr-auto justify-start'
                }`}
              >
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0 text-xs font-bold mt-1">
                    AI
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-emerald-700 text-white rounded-tr-none shadow-sm'
                      : 'bg-white text-zinc-800 border border-emerald-100/90 rounded-tl-none shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-line font-sans">{msg.text}</div>

                  {msg.role === 'model' && (
                    <div className="mt-3 pt-2.5 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400">
                      <span>{msg.timestamp}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                          title="Copy text"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copiedId === msg.id ? t.agronomist.copied : 'Copy'}</span>
                        </button>
                        <button
                          onClick={() => handleSaveToDashboard(msg.text)}
                          className="hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                          title="Save to dashboard"
                        >
                          <BookmarkPlus className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-zinc-700 text-white flex items-center justify-center shrink-0 text-xs font-bold mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-3 text-xs text-emerald-700 p-3 rounded-xl bg-emerald-50 w-fit">
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                <span>AI Agronomist is analyzing soil science and formulating recommendations...</span>
              </div>
            )}
          </div>

          {/* Feedback badge */}
          {savedSuccess && (
            <div className="px-4 py-2 bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              <span>Consultation saved to your Farm Dashboard!</span>
            </div>
          )}

          {/* Chat Input Bar */}
          <div className="p-4 bg-white border-t border-zinc-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={t.agronomist.askPlaceholder}
                disabled={isLoading}
                className="flex-1 px-4 py-3 text-xs sm:text-sm rounded-xl border border-zinc-300 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 bg-white"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">{t.agronomist.sendBtn}</span>
              </button>
            </form>

            <div className="mt-2 text-[11px] text-zinc-400 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{t.agronomist.disclaimer}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
