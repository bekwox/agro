import React, { useState } from 'react';
import {
  BookOpen,
  Video,
  FileText,
  Search,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  PlayCircle,
  CheckCircle,
  X,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { KNOWLEDGE_ARTICLES } from '../data/knowledgeData';
import { KnowledgeArticle } from '../types';

export const KnowledgeHubPage: React.FC = () => {
  const { t, language } = useLanguage();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readingArticle, setReadingArticle] = useState<KnowledgeArticle | null>(null);

  // Video Lesson Simulator Modal
  const [activeVideoLesson, setActiveVideoLesson] = useState<{
    title: string;
    duration: string;
    instructor: string;
    steps: string[];
  } | null>(null);

  const videoLessons = [
    {
      title: 'Precision Soil Sampling & Core Interpretation',
      duration: '14 min',
      instructor: 'Dr. Alimardonov, Soil Science Institute',
      steps: [
        'Grid mapping the parcel into 5-hectare uniform management zones.',
        'Taking zigzag 20cm core sub-samples using an auger to avoid boundary bias.',
        'Thoroughly homogenizing subsamples in a clean plastic container.',
        'Drying and labeling before laboratory spectrophotometry and pH analysis.',
      ],
    },
    {
      title: 'Configuring Automatic Drip Emitters & Pressure Gauges',
      duration: '18 min',
      instructor: 'AgroYordam Engineering Group',
      steps: [
        'Checking static head pressure at the manifold (minimum 1.5 bar for pressure-compensating drippers).',
        'Backwashing sand media filters to remove riverbed algae.',
        'Calibrating Venturi injector flow rates for proportional fertigation.',
        'End-of-line flushing to eliminate sediment and bio-film buildup.',
      ],
    },
    {
      title: 'Beneficial Insects: Deploying Trichogramma & Chrysoperla',
      duration: '12 min',
      instructor: 'AgroYordam IPM Biological Unit',
      steps: [
        'Scouting crops for early pest moth egg-laying on the undersides of young leaves.',
        'Hanging parasitoid capsules at 50-meter intervals at dusk.',
        'Maintaining humidity in canopy to maximize wasp longevity and egg emergence.',
        'Evaluating parasitism rate after 4 days before deciding on further bio-sprays.',
      ],
    },
  ];

  const filteredArticles = KNOWLEDGE_ARTICLES.filter((art) => {
    const titleText = (art.title[language] || art.title.en).toLowerCase();
    const summaryText = (art.summary[language] || art.summary.en).toLowerCase();
    const matchesSearch = titleText.includes(search.toLowerCase()) || summaryText.includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'all' || art.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>Global Agronomic Education Center</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          {t.nav.knowledge}
        </h1>
        <p className="text-sm text-zinc-600 mt-1 max-w-2xl">
          Scientific field guides, sustainable farming methodologies, peer-reviewed agronomy, and video masterclasses.
        </p>
      </div>

      {/* Featured Video Masterclasses Strip */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-lg text-zinc-900">
              Interactive Video Masterclasses
            </h3>
          </div>
          <span className="text-xs text-zinc-500">Step-by-step practical guides</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoLessons.map((vl, idx) => (
            <div
              key={idx}
              onClick={() => setActiveVideoLesson(vl)}
              className="group p-5 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative h-32 rounded-xl bg-gradient-to-tr from-emerald-900 to-green-700 flex items-center justify-center text-white overflow-hidden">
                  <PlayCircle className="w-12 h-12 text-white/90 group-hover:scale-110 transition-transform" />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-[10px] font-bold text-white">
                    {vl.duration}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-zinc-900 group-hover:text-emerald-700 transition-colors">
                  {vl.title}
                </h4>
                <p className="text-xs text-zinc-500">Instructor: {vl.instructor}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-emerald-700">
                <span>Start Interactive Lesson</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Articles Search & Filter */}
      <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles, guides, research..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {['all', 'soil', 'irrigation', 'protection'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize cursor-pointer transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-700 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {cat === 'all' ? 'All Guides' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredArticles.map((art) => {
          const title = art.title[language] || art.title.en;
          const summary = art.summary[language] || art.summary.en;

          return (
            <div
              key={art.id}
              onClick={() => setReadingArticle(art)}
              className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="font-bold text-emerald-700 uppercase">{art.category}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {art.readTimeMin} min read
                  </span>
                </div>

                <h3 className="font-extrabold text-base text-zinc-900 group-hover:text-emerald-700 transition-colors leading-snug">
                  {title}
                </h3>

                <p className="text-xs text-zinc-600 leading-relaxed line-clamp-3">
                  {summary}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                <span className="text-zinc-400">{art.date}</span>
                <span className="font-bold text-emerald-700 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Article Reader Modal */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            onClick={() => setReadingArticle(null)}
            className="fixed inset-0 bg-emerald-950/70 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-y-auto z-10 p-6 sm:p-10 space-y-6">
            <div className="flex items-start justify-between border-b border-zinc-100 pb-4">
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  {readingArticle.category} • {readingArticle.date}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 mt-1">
                  {readingArticle.title[language] || readingArticle.title.en}
                </h2>
                <div className="text-xs text-zinc-500 mt-1">
                  Author: {readingArticle.author} • {readingArticle.readTimeMin} min read
                </div>
              </div>

              <button
                onClick={() => setReadingArticle(null)}
                className="p-2 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content text */}
            <div className="text-xs sm:text-sm text-zinc-800 leading-relaxed space-y-4 whitespace-pre-line font-sans">
              {readingArticle.content[language] || readingArticle.content.en}
            </div>

            <div className="pt-6 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
              <span>AgroYordam AI Scientific Publication</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Article link copied to clipboard!');
                }}
                className="flex items-center gap-1.5 text-emerald-700 hover:underline cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Guide</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Lesson Simulator Modal */}
      {activeVideoLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            onClick={() => setActiveVideoLesson(null)}
            className="fixed inset-0 bg-emerald-950/70 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-hidden z-10 p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  Interactive Video Masterclass
                </span>
                <h3 className="text-xl font-black text-zinc-900 mt-1">
                  {activeVideoLesson.title}
                </h3>
                <span className="text-xs text-zinc-500">
                  {activeVideoLesson.instructor} • {activeVideoLesson.duration}
                </span>
              </div>
              <button
                onClick={() => setActiveVideoLesson(null)}
                className="p-2 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Simulated Stage */}
            <div className="relative h-48 rounded-2xl bg-gradient-to-tr from-emerald-950 via-zinc-900 to-emerald-900 flex flex-col items-center justify-center text-white text-center p-6 space-y-2">
              <PlayCircle className="w-14 h-14 text-emerald-400 animate-pulse-subtle" />
              <span className="text-xs font-bold text-emerald-200">
                Playing Simulation: Practical Agronomy in High Definition
              </span>
            </div>

            {/* Steps Sequence */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-700">
                Key Curriculum Milestones
              </h4>
              <div className="space-y-2">
                {activeVideoLesson.steps.map((st, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs flex items-start gap-2.5 text-zinc-800"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{st}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveVideoLesson(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Close Masterclass
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
