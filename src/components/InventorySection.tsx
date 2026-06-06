import { useState, useEffect } from 'react';
import { SlidersHorizontal, Trash2, Heart, ShieldAlert, Eye, MessageSquareCode } from 'lucide-react';
import { Car } from '../types';
import { INITIAL_CARS } from '../data';

interface InventorySectionProps {
  initialSearchFilters?: {
    brand: string;
    category: string;
    price: string;
  } | null;
  onClearInitialFilters?: () => void;
  onBookTestDriveWithCar: (car: Car) => void;
  onContactConcierge: (interest: string) => void;
}

export default function InventorySection({
  initialSearchFilters,
  onClearInitialFilters,
  onBookTestDriveWithCar,
  onContactConcierge
}: InventorySectionProps) {
  // Inventory state loaded from persistent INITIAL_CARS
  const [cars] = useState<Car[]>(INITIAL_CARS);

  // Filter States
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedMakes, setSelectedMakes] = useState<string[]>([]);
  const [selectedBodyStyles, setSelectedBodyStyles] = useState<string[]>([]);
  const [selectedFuelType, setSelectedFuelType] = useState<string>('All');
  const [favorites, setFavorites] = useState<string[]>([]);

  // Page index state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 4;

  // Sync / Handle filters from home screen search
  useEffect(() => {
    if (initialSearchFilters) {
      if (initialSearchFilters.brand && initialSearchFilters.brand !== 'All Brands') {
        setSelectedMakes([initialSearchFilters.brand]);
      } else {
        setSelectedMakes([]);
      }

      if (initialSearchFilters.category && initialSearchFilters.category !== 'All Categories') {
        setSelectedBodyStyles([initialSearchFilters.category]);
      } else {
        setSelectedBodyStyles([]);
      }

      if (initialSearchFilters.price && initialSearchFilters.price !== 'All Prices') {
        setSelectedFuelType('All'); // Default reset other filters to prevent zero-results instantly
      }
      setSelectedYear('All');
      setCurrentPage(1);
    }
  }, [initialSearchFilters]);

  // Load saved garage favorites from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem('apex_garage_favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse favorites', err);
      }
    }
  }, []);

  // Save favorites to localStorage
  const toggleFavorite = (carId: string) => {
    let nextFavorites = [...favorites];
    if (nextFavorites.includes(carId)) {
      nextFavorites = nextFavorites.filter(id => id !== carId);
    } else {
      nextFavorites.push(carId);
    }
    setFavorites(nextFavorites);
    localStorage.setItem('apex_garage_favorites', JSON.stringify(nextFavorites));
  };

  // Checkbox state togglers
  const handleMakeToggle = (makeName: string) => {
    if (selectedMakes.includes(makeName)) {
      setSelectedMakes(selectedMakes.filter(m => m !== makeName));
    } else {
      setSelectedMakes([...selectedMakes, makeName]);
    }
    setCurrentPage(1);
    if (onClearInitialFilters) onClearInitialFilters();
  };

  const handleBodyStyleToggle = (styleName: string) => {
    if (selectedBodyStyles.includes(styleName)) {
      setSelectedBodyStyles(selectedBodyStyles.filter(s => s !== styleName));
    } else {
      setSelectedBodyStyles([...selectedBodyStyles, styleName]);
    }
    setCurrentPage(1);
    if (onClearInitialFilters) onClearInitialFilters();
  };

  // Clear filters
  const handleClearAllFilters = () => {
    setSelectedYear('All');
    setSelectedMakes([]);
    setSelectedBodyStyles([]);
    setSelectedFuelType('All');
    setCurrentPage(1);
    if (onClearInitialFilters) onClearInitialFilters();
  };

  // Apply Filter Logic
  const filteredCars = cars.filter(car => {
    // 1. Year Filter
    if (selectedYear !== 'All' && car.year.toString() !== selectedYear) {
      return false;
    }

    // 2. Make Filter
    if (selectedMakes.length > 0 && !selectedMakes.includes(car.make)) {
      return false;
    }

    // 3. Body Style Filter
    if (selectedBodyStyles.length > 0 && !selectedBodyStyles.includes(car.bodyStyle)) {
      return false;
    }

    // 4. Fuel Type Filter
    if (selectedFuelType !== 'All' && car.fuelType !== selectedFuelType) {
      return false;
    }

    // 5. If home page search price filter is set, apply price boundaries
    if (initialSearchFilters?.price && initialSearchFilters.price !== 'All Prices') {
      const priceVal = initialSearchFilters.price;
      if (priceVal === 'Under $400k' && car.price >= 400000) return false;
      if (priceVal === '$400k - $1M' && (car.price < 400000 || car.price > 1000000)) return false;
      if (priceVal === 'Over $1M' && car.price <= 1000000) return false;
    }

    return true;
  });

  // Pagination calculation
  const totalItems = filteredCars.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCars = filteredCars.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div id="inventory-section" className="max-w-7xl mx-auto px-6 py-12 bg-black text-white">
      {/* Page Title & Status */}
      <div className="border-b border-zinc-900 pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold tracking-[0.25em] text-red-500 uppercase">AVAILABLE PORTST FOLIO</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase mt-1">CURRENT FLEET</h1>
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-xs text-zinc-500">SAVED GARAGE COUNT:</span>
          <span className="bg-red-950/40 text-red-400 border border-red-900/50 text-[11px] font-bold px-3 py-1 font-mono uppercase">
            {favorites.length} VEHICLES
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filter Panel - Screen 1 Design Replica */}
        <div id="filter-sidebar" className="space-y-8 bg-zinc-950/60 p-6 border border-zinc-900 h-fit rounded-none">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-red-500" />
              <span className="text-xs font-black tracking-widest uppercase">FILTERS</span>
            </div>
            {(selectedYear !== 'All' || selectedMakes.length > 0 || selectedBodyStyles.length > 0 || selectedFuelType !== 'All' || initialSearchFilters) && (
              <button
                id="clear-all-filters-btn"
                onClick={handleClearAllFilters}
                className="flex items-center gap-1.5 text-[10px] font-bold text-red-400 hover:text-red-500 uppercase tracking-widest transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            )}
          </div>

          {/* Scope indicator or helper feedback */}
          {initialSearchFilters?.price && initialSearchFilters.price !== 'All Prices' && (
            <div className="bg-red-950/25 border border-red-900/40 p-2.5 space-y-1">
              <span className="text-[8px] font-bold tracking-wider text-red-500 block uppercase">EXTERNAL SEARCH ACTIVE</span>
              <span className="text-[11px] font-bold text-zinc-300 block">Price: {initialSearchFilters.price}</span>
            </div>
          )}

          {/* Year Select filter */}
          <div className="space-y-3">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-400 block border-l-2 border-red-600 pl-2">Year</label>
            <select
              id="filter-year"
              value={selectedYear}
              onChange={(e) => { setSelectedYear(e.target.value); setCurrentPage(1); }}
              className="w-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600 cursor-pointer"
            >
              <option value="All">All Production Years</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>

          {/* Make Filter Checkbox List */}
          <div className="space-y-3">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-400 block border-l-2 border-red-600 pl-2">Make</label>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {['Ferrari', 'Porsche', 'Lamborghini', 'Aston Martin'].map(brand => (
                <label key={brand} className="flex items-center gap-3 text-xs text-zinc-350 cursor-pointer select-none group">
                  <input
                    id={`checkbox-make-${brand.toLowerCase().replace(' ', '-')}`}
                    type="checkbox"
                    checked={selectedMakes.includes(brand)}
                    onChange={() => handleMakeToggle(brand)}
                    className="w-4 h-4 rounded-none bg-zinc-900 border-zinc-800 text-red-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <span className="group-hover:text-white font-medium transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Body Style Button Grid Option */}
          <div className="space-y-3">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-400 block border-l-2 border-red-600 pl-2">Body Style</label>
            <div className="grid grid-cols-2 gap-2">
              {['Coupe', 'Spyder', 'GT', 'SUV'].map(style => {
                const isActive = selectedBodyStyles.includes(style);
                return (
                  <button
                    id={`btn-toggle-style-${style.toLowerCase()}`}
                    key={style}
                    onClick={() => handleBodyStyleToggle(style)}
                    className={`text-[10px] font-bold tracking-widest uppercase py-2.5 border text-center transition-all ${
                      isActive 
                        ? 'bg-red-600 border-red-600 text-white shadow-[0_0_8px_rgba(220,38,38,0.3)]' 
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fuel Type Radio Buttons */}
          <div className="space-y-3">
            <label className="text-[10px] font-black tracking-widest uppercase text-zinc-400 block border-l-2 border-red-600 pl-2">Fuel Type</label>
            <div className="space-y-2">
              {[
                { id: 'All', label: 'All Fuel Types' },
                { id: 'Gasoline', label: 'Gasoline' },
                { id: 'Hybrid', label: 'Hybrid Integrated' },
                { id: 'Electric', label: 'Electric' }
              ].map(fuel => (
                <label key={fuel.id} className="flex items-center gap-3 text-xs text-zinc-350 cursor-pointer select-none group">
                  <input
                    id={`radio-fuel-${fuel.id.toLowerCase()}`}
                    type="radio"
                    name="fuelType"
                    checked={selectedFuelType === fuel.id}
                    onChange={() => { setSelectedFuelType(fuel.id); setCurrentPage(1); }}
                    className="w-4 h-4 rounded-full bg-zinc-900 border-zinc-850 text-red-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <span className="group-hover:text-white font-medium transition-colors">{fuel.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Inventory Grid - Screen 1 Replica */}
        <div id="fleet-showcase" className="lg:col-span-3 space-y-10">
          <div className="flex items-center justify-between text-xs text-zinc-500 font-mono border-b border-zinc-900/60 pb-3">
            <span>SHOWING {startIndex + 1}-{Math.min(startIndex + itemsPerPage, totalItems)} OF {totalItems} MACHINES AVAILABLE</span>
            <span>SORT: PRICE [ASC]</span>
          </div>

          {paginatedCars.length === 0 ? (
            <div className="bg-zinc-950 border border-zinc-900 p-12 text-center space-y-4">
              <ShieldAlert className="w-12 h-12 text-red-500 mx-auto" />
              <h3 className="text-sm font-bold tracking-widest uppercase">No Vehicles Match Criteria</h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
                Try clearing active parameters or toggling other manufacturers. Our custom acquisition concierge can find any custom model globally.
              </p>
              <button
                id="reset-filters-btn-empty"
                onClick={handleClearAllFilters}
                className="text-[10px] font-bold tracking-widest uppercase bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 px-5 py-2.5 transition-colors cursor-pointer"
              >
                Clear Active Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {paginatedCars.map(car => {
                const isFavorite = favorites.includes(car.id);
                return (
                  <div 
                    id={`car-grid-card-${car.id}`}
                    key={car.id} 
                    className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 flex flex-col group relative"
                  >
                    {/* Favorite Button */}
                    <button
                      id={`favorite-btn-${car.id}`}
                      onClick={() => toggleFavorite(car.id)}
                      className="absolute top-4 right-4 z-20 p-2 bg-black/60 hover:bg-black text-white hover:text-red-500 transition-all cursor-pointer border border-zinc-900"
                      title={isFavorite ? 'Remove from Garage' : 'Add to Garage'}
                    >
                      <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-600 text-red-600' : ''}`} />
                    </button>

                    {/* Image Area */}
                    <div className="h-56 relative overflow-hidden bg-zinc-900 border-b border-zinc-900">
                      <img 
                        src={car.image} 
                        alt={`${car.make} ${car.model}`} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute bottom-3 left-3 bg-black/80 border border-zinc-800 px-2 py-0.5 text-[9px] font-mono tracking-widest text-zinc-400 uppercase">
                        {car.year} COLLECTION
                      </div>
                    </div>

                    {/* Details Box */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase">{car.make}</span>
                          <span className="text-zinc-500 font-mono text-[10px]">{car.fuelType.toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between items-end">
                          <h3 className="text-lg font-bold text-white group-hover:text-red-500 transition-colors uppercase tracking-wide">
                            {car.model}
                          </h3>
                          <span className="text-base font-extrabold text-white font-sans">${car.price.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Performance Specs - Match Screen 1 */}
                      <div className="grid grid-cols-3 gap-2 border-y border-zinc-900 py-3.5">
                        <div className="text-center">
                          <span className="text-[9px] text-zinc-500 block uppercase tracking-wide font-medium">MILEAGE</span>
                          <span className="text-xs font-bold block text-white mt-0.5">{car.mileage.toLocaleString()} mi</span>
                        </div>
                        <div className="text-center">
                          <span className="text-[9px] text-zinc-500 block uppercase tracking-wide font-medium">0-60 MPH</span>
                          <span className="text-xs font-bold block text-white mt-0.5">{car.acceleration}</span>
                        </div>
                        <div className="text-center">
                          <span className="text-[9px] text-zinc-500 block uppercase tracking-wide font-medium">OUTPUT</span>
                          <span className="text-xs font-bold block text-white mt-0.5">{car.hp} HP</span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          id={`inquire-concierge-btn-${car.id}`}
                          onClick={() => onContactConcierge(`Inquiry regarding ${car.make} ${car.model}`)}
                          className="text-[10px] font-bold tracking-widest uppercase border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 py-3 text-center transition-colors cursor-pointer"
                        >
                          Request Info
                        </button>
                        <button
                          id={`book-testdrive-car-btn-${car.id}`}
                          onClick={() => onBookTestDriveWithCar(car)}
                          className="text-[10px] font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white py-3 text-center transition-colors cursor-pointer"
                        >
                          Book Drive
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Simple Pagination Controls */}
          {totalPages > 1 && (
            <div id="inventory-pagination" className="flex items-center justify-between border-t border-zinc-900 pt-6">
              <span className="text-xs text-zinc-500 font-mono">PAGE {currentPage} OF {totalPages}</span>
              <div className="flex gap-2">
                <button
                  id="page-prev-btn"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-zinc-900 bg-zinc-950 text-xs font-bold tracking-widest uppercase text-zinc-200 disabled:opacity-30 disabled:hover:bg-zinc-950 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  PREV
                </button>
                <button
                  id="page-next-btn"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-zinc-900 bg-zinc-950 text-xs font-bold tracking-widest uppercase text-zinc-200 disabled:opacity-30 disabled:hover:bg-zinc-950 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  NEXT
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
