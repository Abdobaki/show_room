import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeSection from './components/HomeSection';
import InventorySection from './components/InventorySection';
import ShowroomSection from './components/ShowroomSection';
import ExperienceSection from './components/ExperienceSection';
import LegacySection from './components/LegacySection';
import BookingModal from './components/BookingModal';
import { Car } from './types';
import { getCars, saveCars } from './data-manager';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchFilters, setSearchFilters] = useState<{ brand: string; category: string; price: string; } | null>(null);
  const [cars, setCars] = useState<Car[]>(() => getCars());

  // Test drive modal controls
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedCarForDrive, setSelectedCarForDrive] = useState<Car | null>(null);

  useEffect(() => {
    saveCars(cars);
  }, [cars]);

  // Home section searches trigger auto navigation to inventory
  const handleSearchSubmit = (filters: { brand: string; category: string; price: string; }) => {
    setSearchFilters(filters);
    setActiveTab('inventory');
  };

  // Quick allocation triggers
  const handleExploreCar = (carId: string) => {
    const matched = cars.find(c => c.id === carId);
    if (matched) {
      setSelectedCarForDrive(matched);
      setBookingModalOpen(true);
    }
  };

  const handleBookTestDriveWithCar = (car: Car) => {
    setSelectedCarForDrive(car);
    setBookingModalOpen(true);
  };

  const handleBookGenericTestDrive = () => {
    setSelectedCarForDrive(null);
    setBookingModalOpen(true);
  };

  const handleContactConciergeFromSection = (interestText: string) => {
    setActiveTab('legacy');
    setTimeout(() => {
      const element = document.getElementById('connect-with-apex');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  return (
    <div id="apex-applet" className="min-h-screen bg-black text-white font-sans flex flex-col justify-between">
      
      {/* Primary Navigation System */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'inventory') {
            setSearchFilters(null);
          }
        }} 
        onBookTestDrive={handleBookGenericTestDrive} 
      />

      {/* Main Responsive Layout Routing */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeSection 
            onSearch={handleSearchSubmit} 
            onExploreCar={handleExploreCar} 
            setActiveTab={setActiveTab}
            cars={cars}
          />
        )}

        {activeTab === 'inventory' && (
          <InventorySection 
            cars={cars}
            initialSearchFilters={searchFilters}
            onClearInitialFilters={() => setSearchFilters(null)}
            onBookTestDriveWithCar={handleBookTestDriveWithCar}
            onContactConcierge={handleContactConciergeFromSection}
          />
        )}

        {activeTab === 'showroom' && (
          <ShowroomSection 
            onBookPrivateViewing={(carName) => {
              handleBookGenericTestDrive();
            }}
            onContactConcierge={handleContactConciergeFromSection}
          />
        )}

        {activeTab === 'experience' && (
          <ExperienceSection />
        )}

        {activeTab === 'legacy' && (
          <LegacySection />
        )}
      </main>

      {/* Persistent Footer and Evolution Indexes */}
      <footer id="apex-footer" className="bg-zinc-950 border-t border-zinc-900 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Node 1 */}
          <div className="space-y-4">
            <span className="text-sm font-black tracking-[0.25em] text-white">
              APEX <span className="text-red-650">LUXE</span>
            </span>
            <p className="text-xs text-zinc-500 leading-relaxed font-light">
              Undisputed masterworks of extreme automotive engineering. Bespoke commissions, historic race-cars, and elite track management services.
            </p>
          </div>

          {/* Node 2 */}
          <div className="space-y-3 font-sans">
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase block">DIRECTORIES</span>
            <ul className="space-y-2 text-xs font-semibold uppercase tracking-widest">
              <li>
                <button 
                  id="footer-nav-inventory-btn"
                  onClick={() => setActiveTab('inventory')} 
                  className="text-zinc-500 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Current Fleet
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-showroom-btn"
                  onClick={() => setActiveTab('showroom')} 
                  className="text-zinc-500 hover:text-white transition-colors text-left cursor-pointer"
                >
                  V12 Showroom
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-experience-btn"
                  onClick={() => setActiveTab('experience')} 
                  className="text-zinc-500 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Member Portal
                </button>
              </li>
              <li>
                <button 
                  id="footer-nav-legacy-btn"
                  onClick={() => setActiveTab('legacy')} 
                  className="text-zinc-500 hover:text-white transition-colors text-left cursor-pointer"
                >
                  Historical Legacy
                </button>
              </li>
              <li>
                <a 
                  id="footer-nav-admin-btn"
                  href="/admin"
                  className="text-zinc-500 hover:text-red-500 transition-colors text-left block"
                >
                  Admin Console
                </a>
              </li>
            </ul>
          </div>

          {/* Node 3 */}
          <div className="space-y-3 font-sans">
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase block">FOLLOW THE EVOLUTION</span>
            <div className="flex gap-4">
              <a href="#instagram" className="text-xs text-zinc-500 hover:text-white transition-colors uppercase font-mono">Instagram</a>
              <a href="#youtube" className="text-xs text-zinc-500 hover:text-white transition-colors uppercase font-mono">Youtube</a>
              <a href="#twitter" className="text-xs text-zinc-500 hover:text-white transition-colors uppercase font-mono">X Corp</a>
            </div>
            <p className="text-[10px] text-zinc-650 leading-normal font-light">
              Transmitting daily telemetry loops, track milestone clips, and private allocation availability announcements.
            </p>
          </div>

          {/* Node 4 */}
          <div className="space-y-3 font-sans">
            <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase block">LICENSING & INTEGRITY</span>
            <p className="text-[10px] text-zinc-500 leading-relaxed font-light">
              © {new Date().getFullYear()} APEX LUXE Collective. All performance indices, brand trademarks, and photographic assets belong exclusively to their physical manufacturers. Hand-crafted with absolute dynamic focus.
            </p>
          </div>
        </div>
      </footer>

      {/* Global Booking Interface Overlay */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preSelectedCar={selectedCarForDrive}
        cars={cars}
      />
    </div>
  );
}
