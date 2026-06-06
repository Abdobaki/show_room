import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { IMAGES } from '../data';
import { InquiryMessage } from '../types';

export default function LegacySection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Acquisitions & Commissions');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState<InquiryMessage | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) {
      alert('Please complete all message fields.');
      return;
    }

    const newInquiry: InquiryMessage = {
      id: "iq-" + Math.random().toString(36).substr(2, 9),
      fullName,
      email,
      interest,
      message,
      createdAt: new Date().toISOString()
    };

    // Store in localStorage history
    const existingStr = localStorage.getItem('apex_concierge_inquiries');
    let historical: InquiryMessage[] = [];
    if (existingStr) {
      try {
        historical = JSON.parse(existingStr);
      } catch (err) {
        console.error(err);
      }
    }
    historical.push(newInquiry);
    localStorage.setItem('apex_concierge_inquiries', JSON.stringify(historical));

    setSubmissionReceipt(newInquiry);
    setSubmitted(true);
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setInterest('Acquisitions & Commissions');
    setMessage('');
    setSubmitted(false);
    setSubmissionReceipt(null);
  };

  return (
    <div id="legacy-section" className="space-y-24 bg-black text-white pb-20">
      {/* Est. 1984 Legacy Hero with vintage styling */}
      <section 
        id="legacy-hero" 
        className="relative h-[70vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.9)), url(${IMAGES.VINTAGE_CLASSIC})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
        <div className="relative text-center max-w-4xl px-6 space-y-4">
          <span className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase block">HISTORICAL ACCRETION</span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-sans font-extrabold tracking-tight uppercase leading-none text-white">
            THE LEGACY OF PRECISION
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 font-mono tracking-widest uppercase">
            ESTABLISHED INDEPENDENTLY 1984
          </p>
        </div>
      </section>

      {/* Legacy Bento Grid parameters */}
      <section id="legacy-bento" className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="border-b border-zinc-900 pb-4">
          <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase block">RECORD CHRONICLES</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase mt-1">HERITAGE MILESTONES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Card 1: Steering Wheel (Cockpit) details */}
          <div 
            className="md:col-span-8 bg-cover bg-center h-80 relative border border-zinc-900 p-8 flex flex-col justify-end group"
            style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.95), rgba(0,0,0,0.3)), url(${IMAGES.STEERING_WHEEL})` }}
          >
            <div className="space-y-2 max-w-md relative z-10">
              <span className="text-[9px] font-mono text-red-400 tracking-wider block uppercase">TACTILE CONTROL HUB</span>
              <h3 className="text-xl font-bold uppercase text-white tracking-wide">Mechanical Mastery</h3>
              <p className="text-xs text-zinc-300 leading-relaxed font-light">
                Every detail, engineered for absolute mechanical domination. Each cockpit steering apparatus integrates hand-polished alcantara and custom dynamic switches, aligning instant telemetry responses with zero sensory lag.
              </p>
            </div>
          </div>

          {/* Card 2: 120+ badge */}
          <div className="md:col-span-4 bg-zinc-950 border border-zinc-900 p-8 flex flex-col justify-between h-80 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 text-zinc-900/40 text-9xl font-black font-sans pointer-events-none select-none">
              120
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-550 block uppercase tracking-widest">GLOBAL TRACK DOMINANCY</span>
              <span className="text-5xl font-extrabold text-white block mt-4 font-sans tracking-tight">120+</span>
              <span className="text-xs text-red-500 font-bold block mt-1 uppercase tracking-widest">WORLD RECORDS BROKEN</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              From continuous 24-hour endurance trials to absolute speed boundaries across European circuits, the Apex performance team has secured undisputed structural validation indexes.
            </p>
          </div>
        </div>
      </section>

      {/* Connect with Apex Form Section (Actionable Contact Panel) */}
      <section id="connect-with-apex" className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact info details */}
        <div id="contact-info-panel" className="lg:col-span-4 space-y-8 bg-zinc-950/60 p-6 border border-zinc-900">
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-widest text-red-400 uppercase block">GEOMETRICAL ALIGNMENT</span>
            <h3 className="text-xs font-bold text-white uppercase tracking-widest leading-relaxed border-b border-zinc-900 pb-3">APEX LUXE HEADQUARTERS</h3>
            <div className="space-y-3 pt-2">
              <p className="text-xs text-zinc-300 font-light flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>Nürburg Route Corridor, Adenau Performance Park, Germany</span>
              </p>
              <p className="text-xs text-zinc-350 font-light flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500" />
                <span>concierge@apexluxe-collective.com</span>
              </p>
              <p className="text-xs text-zinc-350 font-light flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-red-500" />
                <span>+49 (2691) 95400-0</span>
              </p>
            </div>
          </div>

          <div className="space-y-2 border-t border-zinc-900 pt-6">
            <span className="text-[9px] font-mono tracking-widest text-zinc-550 uppercase block">COORDINATE MAPPING INDICATOR</span>
            <div className="bg-zinc-900 p-4 border border-zinc-850 space-y-1.5 font-mono">
              <p className="text-[10px] text-zinc-300">LATITUDE: <span className="text-white font-bold">50.3341° N</span></p>
              <p className="text-[10px] text-zinc-300">LONGITUDE: <span className="text-white font-bold">6.9427° E</span></p>
              <span className="text-[9px] text-emerald-400 font-bold block uppercase mt-2 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" /> SECURE CONDUIT ACTIVE
              </span>
            </div>
          </div>
        </div>

        {/* Actionable Form */}
        <div id="contact-form-panel" className="lg:col-span-8 bg-zinc-950 border border-zinc-900 p-6 sm:p-8 space-y-6">
          <div className="border-b border-zinc-900 pb-4">
            <span className="text-[10px] font-mono tracking-widest text-red-500 uppercase block mb-1">TRANSMIT ENQUIRY STREAM</span>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-white">CONNECT WITH APEX</h2>
          </div>

          {!submitted ? (
            <form id="legacy-connect-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-zinc-450 tracking-widest uppercase">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2.5 text-white rounded-none focus:outline-none focus:border-red-600"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-zinc-450 tracking-widest uppercase">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2.5 text-white rounded-none focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-zinc-450 tracking-widest uppercase">Topic Allocation</label>
                <select
                  id="contact-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600 cursor-pointer"
                >
                  <option value="Acquisitions & Commissions">Acquisitions & Commissions Allocation</option>
                  <option value="Bespoke Configuration Verification">Bespoke Configuration Verification</option>
                  <option value="Elite Track Membership Privileges">Elite Track Membership Privileges</option>
                  <option value="CPO Warranty Evaluation Accounts">CPO Warranty Evaluation Accounts</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-zinc-450 tracking-widest uppercase">Message transmission</label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Convey notes to the executive concierge..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs px-3 py-2.5 text-white rounded-none focus:outline-none focus:border-red-600"
                />
              </div>

              <button
                id="contact-submit-btn"
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-widest uppercase py-3.5 transition-all duration-300 rounded-none hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] cursor-pointer"
              >
                Send Transmission
              </button>
            </form>
          ) : (
            <div id="contact-success" className="text-center py-8 space-y-6 animate-fade-in">
              <div className="inline-flex p-3 bg-emerald-950/40 rounded-full border border-emerald-900/60 text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold uppercase tracking-tight">TRANSMISSION SECURED</h3>
                <p className="text-xs text-zinc-450 leading-relaxed max-w-sm mx-auto font-light">
                  Your executive inquiry has been successfully channeled onto the central hub. A luxury allocation director will contact you via secure stream within 1 business day.
                </p>
              </div>

              {/* Transmission log ticket */}
              <div className="bg-zinc-900 border border-zinc-850 p-4 font-mono text-left max-w-md mx-auto space-y-2 text-[11px]">
                <p className="text-zinc-400">INBOUND TRANSACTION: <span className="text-white font-bold">{submissionReceipt?.id}</span></p>
                <p className="text-zinc-400">APPLICANT SIGNATURE: <span className="text-white font-bold">{submissionReceipt?.fullName}</span></p>
                <p className="text-zinc-400">QUEUE GROUP: <span className="text-red-500 font-bold">{submissionReceipt?.interest}</span></p>
                <p className="text-zinc-500 border-t border-zinc-800 pt-2 text-[10px] mb-0 italic">"{submissionReceipt?.message}"</p>
              </div>

              <button
                id="reset-contact-btn"
                onClick={resetForm}
                className="text-[10px] font-bold tracking-widest uppercase bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 px-5 py-2.5 transition-colors cursor-pointer"
              >
                Transmit Another Entry
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
