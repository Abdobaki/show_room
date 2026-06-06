import React, { useState } from 'react';
import { Search, Sparkles, Shield, Trophy, ChevronRight, Compass } from 'lucide-react';
import { IMAGES } from '../data';

interface HomeSectionProps {
  onSearch: (filters: { brand: string; category: string; price: string; }) => void;
  onExploreCar: (carId: string) => void;
  setActiveTab: (tab: string) => void;
}

export default function HomeSection({ onSearch, onExploreCar, setActiveTab }: HomeSectionProps) {
  // Search Form State
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedPrice, setSelectedPrice] = useState('All Prices');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      brand: selectedBrand,
      category: selectedCategory,
      price: selectedPrice
    });
  };

  return (
    <div id="home-section" className="space-y-24 pb-20 bg-black text-white">
      {/* Hero Header with Background Video/Image */}
      <section 
        id="home-hero" 
        className="relative h-[90vh] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.9)), url(${IMAGES.HERO_BG})` }}
      >
        <div className="absolute inset-0 bg-radial-gradient(ellipse at center, transparent 30%, black 100%) pointer-events-none" />
        
        <div className="relative max-w-5xl mx-auto px-6 text-center z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 bg-red-950/40 border border-red-900/50 px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-red-400 uppercase">THE ESTABLISHMENT OF HIGHER DYNAMICS</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-sans font-extrabold tracking-tight leading-tight uppercase max-w-4xl">
            PRECISION ENGINEERED <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-red-600">PERFORMANCE</span>
          </h1>
          <p className="mt-6 text-sm sm:text-base text-zinc-400 max-w-2xl font-light leading-relaxed">
            The world's absolute pinnacle of bespoke hypercars, rare race derivatives, and premium performance engineering. Curated for the uncompromised.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <button 
              id="hero-explore-btn"
              onClick={() => setActiveTab('inventory')}
              className="text-xs font-bold tracking-widest uppercase bg-transparent hover:bg-white text-white hover:text-black border border-white/30 px-6 py-3.5 transition-all duration-300 rounded-none cursor-pointer"
            >
              Explore Inventory
            </button>
            <button 
              id="hero-showroom-btn" 
              onClick={() => setActiveTab('showroom')}
              className="text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white px-6 py-3.5 transition-all duration-300 rounded-none hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] cursor-pointer"
            >
              The Experience
            </button>
          </div>

          {/* Luxury Floating Search Bar */}
          <form 
            id="hero-search-bar"
            onSubmit={handleSearchSubmit}
            className="w-full max-w-4xl mt-12 bg-zinc-950/80 backend-blur-lg border border-zinc-800 p-3 sm:p-5 grid grid-cols-1 md:grid-cols-4 gap-4 shadow-2xl overflow-hidden"
          >
            {/* Brand Dropdown */}
            <div className="flex flex-col text-left px-3 py-1 border-r border-zinc-900/80 md:border-r last:border-0">
              <label className="text-[9px] font-black tracking-widest uppercase text-zinc-500">Select Brand</label>
              <select
                id="search-select-brand"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-transparent border-0 text-white text-xs font-bold py-1.5 focus:ring-0 focus:outline-none cursor-pointer"
              >
                <option value="All Brands" className="bg-black text-white">All Manufacturers</option>
                <option value="Ferrari" className="bg-black text-white">Ferrari</option>
                <option value="Porsche" className="bg-black text-white">Porsche</option>
                <option value="Lamborghini" className="bg-black text-white">Lamborghini</option>
                <option value="Aston Martin" className="bg-black text-white">Aston Martin</option>
              </select>
            </div>

            {/* Category Dropdown */}
            <div className="flex flex-col text-left px-3 py-1 border-r border-zinc-900/80 md:border-r last:border-0 font-sans">
              <label className="text-[9px] font-black tracking-widest uppercase text-zinc-500">Model Category</label>
              <select
                id="search-select-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent border-0 text-white text-xs font-bold py-1.5 focus:ring-0 focus:outline-none cursor-pointer"
              >
                <option value="All Categories" className="bg-black text-white">All Body Styles</option>
                <option value="Coupe" className="bg-black text-white">Coupe</option>
                <option value="Spyder" className="bg-black text-white">Spyder</option>
                <option value="GT" className="bg-black text-white">Grand Tourer</option>
                <option value="SUV" className="bg-black text-white">Super SUV</option>
              </select>
            </div>

            {/* Price Dropdown */}
            <div className="flex flex-col text-left px-3 py-1 border-r border-zinc-900/80 md:border-r last:border-0">
              <label className="text-[9px] font-black tracking-widest uppercase text-zinc-500">Price Range</label>
              <select
                id="search-select-price"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="bg-transparent border-0 text-white text-xs font-bold py-1.5 focus:ring-0 focus:outline-none cursor-pointer"
              >
                <option value="All Prices" className="bg-black text-white">All Budgets</option>
                <option value="Under $400k" className="bg-black text-white">Under $400,000</option>
                <option value="$400k - $1M" className="bg-black text-white">$400,000 - $1,000,000</option>
                <option value="Over $1M" className="bg-black text-white">&gt; $1,000,000</option>
              </select>
            </div>

            {/* Submit Action */}
            <button
              id="search-submit-btn"
              type="submit"
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-widest uppercase transition-all duration-200 py-3 rounded-none hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] cursor-pointer"
            >
              <Search className="w-4 h-4" />
              Find Your Machine
            </button>
          </form>
        </div>
      </section>

      {/* Latest Arrivals Section */}
      <section id="latest-arrivals" className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-zinc-900 pb-6 gap-4">
          <div>
            <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase">INVENTORY HIGHLIGHTS</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase mt-1">LATEST ARRIVALS</h2>
          </div>
          <button 
            id="view-all-inventory"
            onClick={() => setActiveTab('inventory')}
            className="flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-400 hover:text-white uppercase group transition-colors duration-200 cursor-pointer"
          >
            View Complete Fleet
            <ChevronRight className="w-4 h-4 text-red-500 group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* Dynamic Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Veloce GT650 Card */}
          <div 
            id="car-card-veloce-gt650"
            onClick={() => onExploreCar('veloce-gt650')}
            className="group cursor-pointer bg-zinc-950 border border-zinc-900 overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden bg-zinc-900">
              <img 
                src={IMAGES.VELOCE_GT650} 
                alt="Veloce GT650" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute top-4 left-4 bg-red-600 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
                FEATURED
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">FERRARI</span>
                  <h3 className="text-lg font-bold tracking-wide mt-1 text-white group-hover:text-red-500 transition-colors">Veloce GT650</h3>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-zinc-500 uppercase block font-medium">LIST PRICE</span>
                  <span className="text-base font-bold text-white">$345,000</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-zinc-900 pt-4">
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">OUTPUT</span>
                  <span className="text-sm font-bold block text-white mt-0.5">650 HP</span>
                </div>
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">0-60 MPH</span>
                  <span className="text-sm font-bold block text-white mt-0.5">2.8s</span>
                </div>
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">ENGINE</span>
                  <span className="text-[11px] font-bold block text-white truncate mt-0.5" title="V8 Bi-Turbo">V8 Bi-Turbo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Apex Spectre Card */}
          <div 
            id="car-card-apex-spectre"
            onClick={() => onExploreCar('apex-spectre')}
            className="group cursor-pointer bg-zinc-950 border border-zinc-900 overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden bg-zinc-900">
              <img 
                src={IMAGES.APEX_SPECTRE} 
                alt="Apex Spectre" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute top-4 left-4 bg-yellow-600 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
                HYBRID HYPERCAR
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">LAMBORGHINI</span>
                  <h3 className="text-lg font-bold tracking-wide mt-1 text-white group-hover:text-red-500 transition-colors">Apex Spectre</h3>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-zinc-500 uppercase block font-medium">LIST PRICE</span>
                  <span className="text-base font-bold text-white">$1,200,000</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-zinc-900 pt-4">
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">OUTPUT</span>
                  <span className="text-sm font-bold block text-white mt-0.5">900 HP</span>
                </div>
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">0-60 MPH</span>
                  <span className="text-sm font-bold block text-white mt-0.5">2.1s</span>
                </div>
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">ENGINE</span>
                  <span className="text-[11px] font-bold block text-white truncate mt-0.5" title="V12 Hybrid">V12 Hybrid</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pioneer Heritage Card */}
          <div 
            id="car-card-pioneer-heritage"
            onClick={() => onExploreCar('pioneer-heritage')}
            className="group cursor-pointer bg-zinc-950 border border-zinc-900 overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden bg-zinc-900">
              <img 
                src={IMAGES.PIONEER_HERITAGE} 
                alt="Pioneer Heritage" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute top-4 left-4 bg-teal-700 text-white text-[9px] font-bold tracking-widest uppercase px-2.5 py-1">
                LIMITED SERIES
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-zinc-500 uppercase">PORSCHE</span>
                  <h3 className="text-lg font-bold tracking-wide mt-1 text-white group-hover:text-red-500 transition-colors">Pioneer Heritage</h3>
                </div>
                <div className="text-right">
                  <span className="text-[9px] text-zinc-500 uppercase block font-medium">LIST PRICE</span>
                  <span className="text-base font-bold text-white">$890,000</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-zinc-900 pt-4">
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">OUTPUT</span>
                  <span className="text-sm font-bold block text-white mt-0.5">520 HP</span>
                </div>
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">0-60 MPH</span>
                  <span className="text-sm font-bold block text-white mt-0.5">3.4s</span>
                </div>
                <div className="text-center bg-zinc-900/50 p-2">
                  <span className="text-[10px] text-zinc-500 block">ENGINE</span>
                  <span className="text-[11px] font-bold block text-white truncate mt-0.5" title="Flat-6 Engine">Flat-6 Classic</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Experience Section */}
      <section id="home-experience" className="bg-zinc-950 py-20 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase block mb-1">CLIENT PRIVILEGES</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">THE EXPERIENCE</h2>
            </div>

            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex gap-4 items-start border-b border-zinc-900 pb-5">
                <span className="p-3 bg-red-950/40 rounded-none border border-red-900/40 text-red-500">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">Private Concierge</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Your dedicated client advisor coordinates bespoke vehicle creation, bespoke global delivery, logistics management, and title collection details.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4 items-start border-b border-zinc-900 pb-5">
                <span className="p-3 bg-red-950/40 rounded-none border border-red-900/40 text-red-500">
                  <Trophy className="w-5 h-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">Track Circuit Access</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Access to exclusive, private track days across the top international circuits. Receive 1-on-1 performance telemetric feedback from world championship-grade track drivers.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4 items-start">
                <span className="p-3 bg-red-950/40 rounded-none border border-red-900/40 text-red-500">
                  <Shield className="w-5 h-5" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">Secure Micro-Climate Storage</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    Biometrically gated, climate-controlled preservation units featuring high-capacity trickle cell connections and professional status cycles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* High Tech cockpit layout */}
          <div className="relative h-[28rem] lg:h-[32rem] overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
            <img 
              src={IMAGES.COCKPIT} 
              alt="Bespoke luxury cockpit interior" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-75" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur border border-zinc-850 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2- h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-mono tracking-widest uppercase text-emerald-400">TELEMETRY SYSTEM ALIGNED</span>
              </div>
              <p className="text-xs text-zinc-300 font-light">
                APEX digital ecosystem syncs active telemetry data directly to your dashboard device. Complete live lap monitoring, performance mapping, and dynamic service triggers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engineered Beyond Limits Bento Section */}
      <section id="beyond-limits" className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="space-y-2">
          <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase block">FLUID DYNAMICS & COMPOSITES</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">ENGINEERED BEYOND LIMITS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Card 1: Cd */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between h-48">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 tracking-widest block uppercase">AERODYNAMIC INDEX</span>
              <span className="text-4xl font-extrabold tracking-tight text-white block mt-2">0.24 Cd</span>
            </div>
            <div className="space-y-1">
              <div className="w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                <div className="bg-red-600 h-full w-[85%]" />
              </div>
              <span className="text-[9px] text-zinc-400 block tracking-wide uppercase">Dynamic Active Aero Efficiency</span>
            </div>
          </div>

          {/* Card 2: 2.4s */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between h-48">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 tracking-widest block uppercase">0-100 KM/H SPRINTS</span>
              <span className="text-4xl font-extrabold tracking-tight text-white block mt-2">2.4s</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-zinc-400 block tracking-widest uppercase">VELOCITY INTERVALS:</span>
              <div className="flex justify-between text-[8px] font-mono text-zinc-600 border-t border-zinc-900 pt-1.5">
                <span>0-60: 2.1s</span>
                <span>0-120: 3.5s</span>
              </div>
            </div>
          </div>

          {/* Card 3: 380+ km/h Speedometer */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between h-48 relative overflow-hidden">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 tracking-widest block uppercase">MAX VELOCITY V-MAX</span>
              <span className="text-4xl font-extrabold tracking-tight text-white block mt-2">380+</span>
            </div>
            <div className="space-y-1">
              <span className="text-[9px] text-zinc-400 block tracking-wide uppercase font-medium">TERMINAL KM/H SCALE</span>
              <div className="flex gap-1">
                {[...Array(12)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-2 w-1.5 ${i < 10 ? 'bg-red-600' : 'bg-zinc-800'}`} 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Card 4: Carbon Composite Details */}
          <div 
            className="md:col-span-1 bg-cover bg-center border border-zinc-900 p-6 flex flex-col justify-between h-48 relative group"
            style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.6)), url(${IMAGES.CARBON_WEAVE})` }}
          >
            <div>
              <span className="text-[10px] font-mono text-red-500 tracking-widest block uppercase">MATERIAL MASTERY</span>
              <h3 className="text-xs font-bold text-white tracking-widest uppercase mt-1">Carbon Composite</h3>
            </div>
            <p className="text-[10px] text-zinc-300 leading-normal font-light">
              Ultra-high-modulus weave crafted in custom autoclave tanks reducing overall vehicle mass while raising structural torsional rigidity limits.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
