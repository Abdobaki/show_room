import React, { useState } from 'react';
import { Sparkles, BarChart2, ShieldCheck, Mail, Map, Settings, Compass, HelpCircle } from 'lucide-react';
import { IMAGES } from '../data';

export default function ExperienceSection() {
  // Calculator State
  const [userBrand, setUserBrand] = useState('Ferrari');
  const [userYear, setUserYear] = useState(2021);
  const [userMileage, setUserMileage] = useState(5000);
  const [userCondition, setUserCondition] = useState('Concierge Perfect');
  const [estimatedValue, setEstimatedValue] = useState<number | null>(null);

  const calculateEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    // High-end rough valuation algorithm
    let basePrice = 250000;
    if (userBrand === 'Ferrari') basePrice = 280000;
    if (userBrand === 'Lamborghini') basePrice = 260000;
    if (userBrand === 'Porsche') basePrice = 180000;
    if (userBrand === 'Aston Martin') basePrice = 190000;

    // Depreciation components
    const yearsDeduction = (2025 - userYear) * 15000;
    const mileageDeduction = userMileage * 6.5;
    let conditionMultiplier = 1.0;
    if (userCondition === 'Track Prepped') conditionMultiplier = 0.9;
    if (userCondition === 'Minor Scratches') conditionMultiplier = 0.82;

    const result = Math.max(80000, Math.round((basePrice - yearsDeduction - mileageDeduction) * conditionMultiplier));
    setEstimatedValue(result);
  };

  return (
    <div id="experience-section" className="space-y-24 bg-black text-white pb-20">
      {/* Immersive Hero Header */}
      <section 
        id="experience-hero" 
        className="relative h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.9)), url(${IMAGES.COCKPIT})` }}
      >
        <div className="absolute inset-0 bg-radial-gradient(ellipse at center, transparent 30%, black 100%) pointer-events-none" />
        <div className="relative text-center max-w-4xl px-6 space-y-4">
          <span className="text-xs font-bold tracking-[0.25em] text-red-500 uppercase block">UNRIVALED PRIVILEGES</span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-sans font-extrabold tracking-tight uppercase leading-none">
            APEX CLIENT PORTAL
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-xl mx-auto">
            Access elite racing circuits, calculate valuation trade-ins, and explore your premium security and maintenance protocols.
          </p>
        </div>
      </section>

      {/* Interactive Trade-In Valuation Panel */}
      <section id="valuation-calculator" className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Intro */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase block">FINANCIAL REALLOCATION</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">VALUATION PORTAL</h2>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed font-light">
            We provide absolute fluid market appraisals for sports, luxury, and hypercar portfolios. Enter your vehicle coordinates below to calculate an estimated capital trade allocation towards any direct APEX Acquisition series in real-time.
          </p>
          <div className="bg-zinc-950 border border-zinc-900 p-5 space-y-4">
            <div className="flex gap-3 items-start text-xs font-light text-zinc-350">
              <span className="p-1.5 bg-red-950/40 text-red-500 border border-red-900/40">
                <BarChart2 className="w-3.5 h-3.5" />
              </span>
              <p>Dynamic assessment incorporates live regional volume variables and auction results.</p>
            </div>
            <div className="flex gap-3 items-start text-xs font-light text-zinc-350">
              <span className="p-1.5 bg-red-950/40 text-red-500 border border-red-900/40">
                <ShieldCheck className="w-3.5 h-3.5" />
              </span>
              <p>Guaranteed initial visual parameters hold valid for 30 historical business days.</p>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-7 bg-zinc-950 border border-zinc-900 p-6 sm:p-8 space-y-8">
          <form id="valuation-form" onSubmit={calculateEstimate} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Original Manufacturer</label>
              <select
                id="valuation-select-brand"
                value={userBrand}
                onChange={(e) => { setUserBrand(e.target.value); setEstimatedValue(null); }}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-white px-3 py-2.5 rounded-none focus:outline-none"
              >
                <option value="Ferrari">Ferrari</option>
                <option value="Porsche">Porsche</option>
                <option value="Lamborghini">Lamborghini</option>
                <option value="Aston Martin">Aston Martin</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Production Year</label>
              <select
                id="valuation-select-year"
                value={userYear}
                onChange={(e) => { setUserYear(Number(e.target.value)); setEstimatedValue(null); }}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-white px-3 py-2.5 rounded-none focus:outline-none"
              >
                {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018].map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>

            {/* Mileage Input with real-time numeric typing */}
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Mileage Coordinate (mi)</label>
              <input
                id="valuation-input-mileage"
                type="number"
                value={userMileage}
                onChange={(e) => { setUserMileage(Number(e.target.value)); setEstimatedValue(null); }}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-white px-3 py-2 rounded-none focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Condition Profile</label>
              <select
                id="valuation-select-condition"
                value={userCondition}
                onChange={(e) => { setUserCondition(e.target.value); setEstimatedValue(null); }}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-white px-3 py-2.5 rounded-none focus:outline-none"
              >
                <option value="Concierge Perfect">Concierge Perfect (Fully Detailed)</option>
                <option value="Track Prepped">Track Prepped (Maintained)</option>
                <option value="Minor Scratches">Minor Scratches (Needs re-seal)</option>
              </select>
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                id="valuation-calculate-btn"
                type="submit"
                className="w-full text-xs font-bold tracking-widest uppercase bg-red-650 hover:bg-red-700 text-white py-3.5 transition-colors cursor-pointer text-center"
              >
                Perform Appraisal Synthesis
              </button>
            </div>
          </form>

          {/* Calculator Output presentation banner */}
          {estimatedValue !== null && (
            <div id="valuation-result-box" className="border-t border-zinc-900 pt-6 animate-fade-in space-y-4">
              <div className="bg-zinc-900 border border-zinc-850 p-5 space-y-2 text-center">
                <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase block">ESTIMATED VALUATION OUTLET</span>
                <span className="text-3xl font-extrabold text-white font-sans">${estimatedValue.toLocaleString()}*</span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold block uppercase mt-1">CODE SECURED: ALLOCATION LEVEL 4</span>
              </div>
              <p className="text-[10px] text-zinc-500 text-center italic leading-relaxed">
                *The computed coordinates stand as an approximate guideline. Direct physical inspection conducted at an APEX workshop is mandatory to secure definitive contract numbers.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Elite Circulatory Track Program details box */}
      <section id="track-membership-map" className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="space-y-2 text-center">
          <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase block text-center">DYNAMIC TRAINING ACCRETIONS</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase text-center">ELITE CIRCUIT PERIMETARY</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'NÜRBURGRING NORDSCHLEIFE', country: 'Germany', length: '20.8 KM', detail: 'The absolute benchmark. Receive telemetry training maps aligned with dynamic elevation shifts.' },
            { name: 'SPA-FRANCORCHAMPS', country: 'Belgium', length: '7.0 KM', detail: 'Conquer Eau Rouge with professional aero coaches detailing exact lateral compression limits.' },
            { name: 'MONZA ENI CIRCUIT', country: 'Italy', length: '5.7 KM', detail: 'Maximum terminal velocities. Align DRS configurations and heavy slipstream variables.' }
          ].map((circuit, idx) => (
            <div key={idx} className="bg-zinc-950 border border-zinc-900 p-6 space-y-4 hover:border-zinc-800 transition-colors">
              <div className="flex justify-between items-start border-b border-zinc-900 pb-3">
                <div>
                  <span className="text-[9px] font-mono text-zinc-500 tracking-wider uppercase block">{circuit.country}</span>
                  <h3 className="text-sm font-black text-white uppercase mt-0.5">{circuit.name}</h3>
                </div>
                <span className="text-[10px] font-mono text-red-500 font-bold bg-red-950/20 border border-red-900/30 px-2 py-0.5">{circuit.length}</span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">{circuit.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
