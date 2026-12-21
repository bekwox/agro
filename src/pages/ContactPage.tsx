import React, { useState } from 'react';
import {
  Mail,
  Send,
  MapPin,
  Globe,
  User,
  ShieldCheck,
  CheckCircle,
  MessageSquare,
  Building,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageId } from '../types';

export const ContactPage: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [inquiryType, setInquiryType] = useState('farmer');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Mail className="w-4 h-4 text-emerald-600" />
          <span>Official Communication Channels</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-zinc-900 tracking-tight">
          {t.nav.contact}
        </h1>
        <p className="text-sm text-zinc-600 leading-relaxed">
          Reach out to the AgroYordam AI global team for agricultural advisory partnerships, enterprise integrations, or agronomy research collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Column: Official Project Info */}
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-emerald-900 to-zinc-950 text-white shadow-xl space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-emerald-300">
                Official Project Record
              </span>
              <h2 className="text-3xl font-black text-white mt-1">
                AgroYordam AI
              </h2>
            </div>

            <div className="space-y-2 text-sm text-emerald-100 border-l-2 border-emerald-500 pl-4">
              <p>
                <strong>Founder and Creator:</strong> {t.founderName}
              </p>
              <p>
                <strong>Main Slogan:</strong> "{t.slogan}"
              </p>
              <p className="text-emerald-300 italic">
                <strong>Uzbek Slogan:</strong> "{t.uzbekSlogan}"
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-emerald-200/90 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Global Headquarters: Tashkent, Uzbekistan • International Operations</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>contact@agroyordam.ai • support@agroyordam.ai</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Available in 8 World Languages with RTL Arabic Support</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-3 text-xs">
              <button
                onClick={() => onNavigate('about')}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer"
              >
                Learn About Us
              </button>
              <button
                onClick={() => onNavigate('privacy')}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => onNavigate('terms')}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="p-8 rounded-3xl bg-white border border-emerald-100 shadow-sm space-y-6">
          <h3 className="font-bold text-lg text-zinc-900">
            Send an Inquiry
          </h3>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="font-extrabold text-emerald-900 text-lg">
                Thank You for Contacting AgroYordam AI!
              </h4>
              <p className="text-xs text-zinc-600 max-w-sm mx-auto leading-relaxed">
                Your inquiry has been received. An agronomy specialist will review your details and respond shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-zinc-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Jasurbek Rahimov"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
                  />
                </div>
                <div>
                  <label className="font-bold text-zinc-700 block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. jasur@farm.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-zinc-700 block mb-1">Organization / Farm Name</label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Samarkand Agro Cluster"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
                  />
                </div>
                <div>
                  <label className="font-bold text-zinc-700 block mb-1">Inquiry Category</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-emerald-500 bg-zinc-50 cursor-pointer"
                  >
                    <option value="farmer">Farmer / Grower Support</option>
                    <option value="enterprise">Agricultural Enterprise / Cluster</option>
                    <option value="research">University / Academic Research</option>
                    <option value="media">Press & Media Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-zinc-700 block mb-1">Your Message *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can AgroYordam AI assist your agricultural operations?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm shadow-md shadow-emerald-700/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
