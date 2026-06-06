import { useState } from 'react';
import { Sparkles, Calendar, BookOpen, PenTool, CheckCircle, Flame, ShieldCheck } from 'lucide-react';
import { IMAGES, SHOWROOM_V12_SPIDER } from '../data';

interface ShowroomProps {
  onBookPrivateViewing: (carName: string) => void;
  onContactConcierge: (interest: string) => void;
}

export default function ShowroomSection({ onBookPrivateViewing, onContactConcierge }: ShowroomProps) {
  // Configurator Choices State
  const [paintColor, setPaintColor] = useState({ name: 'Rosso Scuderia', bg: 'bg-red-650', hex: '#cf1111', code: 'RS-901' });
  const [wheels, setWheels] = useState('21" Monoblock Forged Aero Alloys');
  const [interior, setInterior] = useState('Nero Ade Alcantara with Rosso Stitching');
  const [configSaved, setConfigSaved] = useState(false);

  const colors = [
    { name: 'Rosso Scuderia', bg: 'bg-red-650', hex: '#cf1111', code: 'RS-901' },
    { name: 'Grigio Titanio', bg: 'bg-zinc-650', hex: '#63666a', code: 'GT-503' },
    { name: 'Giallo Modena', bg: 'bg-amber-450', hex: '#ffc72c', code: 'GM-112' },
    { name: 'Verde British', bg: 'bg-emerald-850', hex: '#004225', code: 'VB-854' }
  ];

  const wheelsList = [
    '21" Monoblock Forged Aero Alloys (Satin Black)',
    '20" Carbon Composite Superlight Multi-Spoke',
    '21" Classic Racing Multi-piece (Polished Edge)'
  ];

  const interiors = [
    'Nero Ade Alcantara with active carbon weave & red stitches',
    'Crema Antique Saddle Leather with silver precision highlight',
    'Verde Racing Sport Alcantara with emerald contrast detail'
  ];

  const handleSaveConfig = () => {
    setConfigSaved(true);
    setTimeout(() => {
      setConfigSaved(false);
      onContactConcierge(`Bespoke Configuration Request: ${SHOWROOM_V12_SPIDER.name} in ${paintColor.name} paint work, with ${wheels}, and ${interior} interior.`);
    }, 2000);
  };

  return (
    <div id="showroom-section" className="space-y-24 bg-black text-white pb-20">
      {/* Showroom Header Screen 2 Replica */}
      <section 
        id="showroom-hero" 
        className="relative h-[80vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.9)), url(${SHOWROOM_V12_SPIDER.heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30 pointer-events-none" />
        <div className="absolute top-6 left-6 flex items-center gap-2">
          <span className="bg-red-650/40 text-red-500 border border-red-900/50 text-[10px] uppercase font-mono px-3 py-1 tracking-widest font-black">
            CERTIFIED PRE-OWNED AVAILABLE
          </span>
        </div>

        <div className="relative text-center max-w-4xl px-6 space-y-6 z-10">
          <span className="text-xs font-bold tracking-[0.3em] text-red-500 uppercase block">{SHOWROOM_V12_SPIDER.edition}</span>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-sans font-extrabold tracking-tight uppercase leading-none text-white">
            {SHOWROOM_V12_SPIDER.name}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-450 tracking-[0.2em] uppercase font-bold text-zinc-300">
            BASE COMMISSION: {SHOWROOM_V12_SPIDER.price}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8 pt-4">
            <button
              id="quote-request-btn"
              onClick={() => onContactConcierge(`Requesting Commission Quote for ${SHOWROOM_V12_SPIDER.name}`)}
              className="text-xs font-bold tracking-widest uppercase bg-transparent hover:bg-white text-white hover:text-black border border-white/30 px-6 py-4 transition-all duration-300 rounded-none cursor-pointer"
            >
              Request Quote
            </button>
            <button
              id="showroom-book-view-btn"
              onClick={() => onBookPrivateViewing(SHOWROOM_V12_SPIDER.name)}
              className="text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white px-6 py-4 transition-all duration-300 rounded-none hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] cursor-pointer"
            >
              Book A Private Viewing
            </button>
          </div>
        </div>
      </section>

      {/* Bento Grid: Technical Specifications */}
      <section id="showroom-specs" className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="border-b border-zinc-900 pb-4">
          <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase">ENGINEERING RIGOR</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase mt-1">TECHNICAL SPECIFICATIONS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Card Engine */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between min-h-[12rem] h-auto space-y-4">
            <div>
              <span className="text-[10px] font-mono text-zinc-550 tracking-widest block uppercase">PROPULSION MOTIF</span>
              <span className="text-2xl font-extrabold text-white block mt-2">{SHOWROOM_V12_SPIDER.specs.displacement}</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              {SHOWROOM_V12_SPIDER.specs.displacementDesc}
            </p>
          </div>

          {/* Card Power */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between min-h-[12rem] h-auto space-y-4">
            <div>
              <span className="text-[10px] font-mono text-zinc-550 tracking-widest block uppercase">CRANK OUTPUT</span>
              <span className="text-2xl font-extrabold text-white block mt-2">{SHOWROOM_V12_SPIDER.specs.power}</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              {SHOWROOM_V12_SPIDER.specs.powerDesc}
            </p>
          </div>

          {/* Card Accel */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-between min-h-[12rem] h-auto space-y-4">
            <div>
              <span className="text-[10px] font-mono text-zinc-550 tracking-widest block uppercase">LAUNCH VELOCITY</span>
              <span className="text-2xl font-extrabold text-white block mt-2">{SHOWROOM_V12_SPIDER.specs.acceleration}</span>
            </div>
            <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
              {SHOWROOM_V12_SPIDER.specs.accelerationDesc}
            </p>
          </div>

          {/* Mini engine image tile - Screen 2 Grid Matching */}
          <div 
            className="md:col-span-1 bg-cover bg-center border border-zinc-900 p-6 flex flex-col justify-between min-h-[12rem] relative group"
            style={{ backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.3)), url(${IMAGES.ENGINE_BAY})` }}
          >
            <div className="absolute top-4 right-4 text-red-500 animate-pulse">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-red-400 block uppercase">ASSEMBLY BLOCK</span>
              <h3 className="text-xs font-extrabold text-white tracking-wider uppercase mt-1">NA-V12 V-ANGLE</h3>
            </div>
            <p className="text-[9px] text-zinc-300 leading-normal font-light">
              Finished with hand-aligned composite seals and variable throttle mappings.
            </p>
          </div>
        </div>

        {/* Detailed technical table parameters */}
        <div id="tech-details-table" className="pt-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <h3 className="text-xs font-bold tracking-widest text-zinc-400 uppercase border-b border-zinc-900 pb-2">CHASSIS & TRANSMISSION SCHEMATICS</h3>
            <div className="divide-y divide-zinc-900">
              {SHOWROOM_V12_SPIDER.technical.map((item, index) => (
                <div key={index} className="py-3 flex flex-col sm:flex-row justify-between sm:items-center gap-1.5">
                  <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{item.label}</span>
                  <span className="text-xs text-zinc-200 font-bold font-mono">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* V-Max terminal dynamic speed indicator */}
          <div className="bg-zinc-950 border border-zinc-900 p-8 space-y-6">
            <div className="space-y-1">
              <span className="text-[9px] font-mono text-zinc-500 tracking-widest uppercase block">TERMINAL PERFORMANCE</span>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">ACTIVE EXHAUST & V-MAX COUPLER</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-zinc-455 font-mono">
                  <span className="text-zinc-400">MAX SPEED PROFILE</span>
                  <span className="font-bold text-red-500">{SHOWROOM_V12_SPIDER.specs.topSpeed}</span>
                </div>
                <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-red-650 h-full w-[94%]" />
                </div>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                {SHOWROOM_V12_SPIDER.specs.topSpeedDesc} Handcrafted double resonator arrays switch airflow geometry at 5200 RPM, extracting optimal back pressure parameters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Screen 2 Narrative section */}
      <section 
        id="showroom-narrative" 
        className="bg-cover bg-center py-24 border-y border-zinc-900 relative"
        style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.95) 40%, rgba(0,0,0,0.6) 80%), url(${SHOWROOM_V12_SPIDER.altImage})` }}
      >
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black/50 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 bg-red-950/40 border border-red-900/50 px-3 py-1">
                <span className="text-[9px] font-mono font-black text-red-400 tracking-widest uppercase">LIMITED NUMERICAL RANGE</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
                {SHOWROOM_V12_SPIDER.narrativeTitle}
              </h2>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed font-light">
              {SHOWROOM_V12_SPIDER.narrativeBody}
            </p>
            <div className="grid grid-cols-2 gap-6 bg-black/60 border border-zinc-900/80 p-5">
              <div>
                <span className="text-[10px] text-zinc-550 block font-mono uppercase tracking-wider">CHASSIS DECOY</span>
                <span className="text-lg font-bold text-white block uppercase mt-1">CARBON Fiber Tub</span>
                <p className="text-[11px] text-zinc-400 mt-1 font-light leading-normal">{SHOWROOM_V12_SPIDER.chassisBody}</p>
              </div>
              <div>
                <span className="text-[10px] text-zinc-555 block font-mono uppercase tracking-wider">PRODUCTION LIMIT</span>
                <span className="text-lg font-bold text-red-500 block uppercase mt-1">1 of 50 Global Units</span>
                <p className="text-[11px] text-zinc-400 mt-1 font-light leading-normal">Secured using client allocation protocols prior to structural autoclave laying phases.</p>
              </div>
            </div>
          </div>
          
          {/* Backplate detail visuals */}
          <div className="relative h-80 overflow-hidden bg-zinc-950 border border-zinc-900 p-6 flex flex-col justify-end space-y-4">
            <img 
              src={IMAGES.EXHAUST_DIFF} 
              alt="Carbon aerodynamic wing layout detail" 
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover filter brightness-50" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
            <div className="relative space-y-1">
              <span className="text-[9px] font-mono text-red-400 tracking-widest uppercase block">AERODYNAMIC DEPLOYMENT</span>
              <h4 className="text-sm font-bold text-white uppercase sm:tracking-wider">CARBON composite diffuser systems</h4>
              <p className="text-[11px] text-zinc-300 font-light leading-normal">
                Reduces chassis drag metrics by optimizing active draft parameters behind the rear axle hubs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Showroom Interactive Customizer widget */}
      <section id="showroom-bespoke" className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="space-y-2 border-b border-zinc-900 pb-4">
          <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase block">BESPOKE SERVICES CLIENT PORTAL</span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">APEX BESPOKE CONFIGURATOR</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left panel: Active Combination Summary */}
          <div className="lg:col-span-8 bg-zinc-950 border border-zinc-900 p-8 flex flex-col justify-between relative overflow-hidden h-[450px]">
            {/* Visual background placeholder indicating color accent */}
            <div className="absolute inset-0 opacity-15 mix-blend-color-burn pointer-events-none" style={{ background: `radial-gradient(circle, ${paintColor.hex} 0%, black 100%)` }} />
            
            <div className="space-y-6 relative">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
                <span className="text-xs font-mono text-zinc-500 uppercase">MODEL SPECIFICATION SHEET</span>
                <span className="text-[10px] text-red-500 font-mono font-bold font-sans">CODE ID: C-{paintColor.code}</span>
              </div>

              {/* Dynamic Mockup Description */}
              <div className="space-y-4">
                <h3 className="text-4xl font-semibold tracking-wide uppercase text-white transition-all">
                  APEX V12 <span className="text-red-500">SPIDER</span> CUSTOM
                </h3>
                <div className="space-y-3 font-sans">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full border border-zinc-700 font-sans" style={{ backgroundColor: paintColor.hex }} />
                    <p className="text-sm font-medium">PAINT EXTERIOR: <span className="font-bold text-white select-none">{paintColor.name}</span></p>
                  </div>
                  <p className="text-xs text-zinc-400">WHEELS SETTING: <span className="font-bold text-white select-none">{wheels}</span></p>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">CABIN LAYOUT: <span className="font-bold text-white select-none">{interior}</span></p>
                </div>
              </div>
            </div>

            {/* Dynamic asset showcase based on selection */}
            <div className="relative border-t border-zinc-900 pt-6 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-zinc-550 block font-mono uppercase tracking-wider">COMPLETED INTEGRATION STATUS</span>
                <span className="text-xs text-emerald-400 font-bold block uppercase mt-0.5 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> Ready for Commission Allocation
                </span>
              </div>
              <button 
                id="save-config-commission-btn"
                onClick={handleSaveConfig}
                className="text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white px-5 py-3 transition-colors cursor-pointer"
              >
                {configSaved ? 'TRANSFERRED TRANSMISSION...' : 'Save & Submit Spec'}
              </button>
            </div>
          </div>

          {/* Right panel: Active controls */}
          <div className="lg:col-span-4 space-y-6">
            {/* Color selection */}
            <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-4">
              <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Paint Exterior Colour</span>
              <div className="grid grid-cols-2 gap-3">
                {colors.map((colorSpec) => (
                  <button
                    id={`paint-color-btn-${colorSpec.name.toLowerCase().replace(' ', '-')}`}
                    key={colorSpec.name}
                    onClick={() => setPaintColor(colorSpec)}
                    className={`flex items-center gap-2 p-2 border text-left transition-colors cursor-pointer ${
                      paintColor.name === colorSpec.name ? 'border-red-600 bg-zinc-900/40 text-white' : 'border-zinc-900 hover:border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full ${colorSpec.bg} border border-black/40`} />
                    <span className="text-[10px] font-bold uppercase truncate">{colorSpec.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wheels selection */}
            <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-3">
              <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Bespoke Wheel Setup</span>
              <div className="flex flex-col gap-2">
                {wheelsList.map((wheelOption) => (
                  <button
                    id={`wheels-option-btn-${wheelOption.split(' ')[1].toLowerCase()}`}
                    key={wheelOption}
                    onClick={() => setWheels(wheelOption)}
                    className={`text-[10px] text-left font-bold tracking-widest uppercase py-2.5 px-3 border transition-all cursor-pointer ${
                      wheels === wheelOption ? 'bg-red-600/10 border-red-600 text-white' : 'bg-black border-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {wheelOption}
                  </button>
                ))}
              </div>
            </div>

            {/* Cabin Interiors select */}
            <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-3">
              <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase">Cabin Alcantara / Leather</span>
              <div className="flex flex-col gap-2">
                {interiors.map((interiorOption) => (
                  <button
                    id={`interior-option-btn-${interiorOption.split(' ')[0].toLowerCase()}`}
                    key={interiorOption}
                    onClick={() => setInterior(interiorOption)}
                    className={`text-[9px] text-left font-bold tracking-wider py-2 px-3 border transition-all cursor-pointer ${
                      interior === interiorOption ? 'bg-red-600/10 border-red-600 text-white' : 'bg-black border-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {interiorOption}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
