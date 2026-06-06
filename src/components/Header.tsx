import { useState } from 'react';
import { Menu, X, Car } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookTestDrive: () => void;
}

export default function Header({ activeTab, setActiveTab, onBookTestDrive }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: 'home', label: 'Home' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'showroom', label: 'Showroom' },
    { id: 'experience', label: 'Experience' },
    { id: 'legacy', label: 'Legacy' }
  ];

  return (
    <header id="apex-header" className="sticky top-0 z-50 bg-black/85 backdrop-blur-md border-b border-zinc-900 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          id="brand-logo"
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => { setActiveTab('home'); }}
        >
          <span className="text-xl font-bold tracking-[0.25em] text-white">
            APEX <span className="text-red-600">LUXE</span>
          </span>
        </div>

        {/* Desktop Nav Items */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navigationItems.map((item) => (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-200 relative py-2 ${
                activeTab === item.id 
                  ? 'text-white' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-600 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* CTA Button & Mobile Trigger */}
        <div className="flex items-center gap-4">
          <button
            id="book-test-drive-btn"
            onClick={onBookTestDrive}
            className="hidden sm:inline-flex text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 transition-colors text-white px-5 py-2.5 rounded-none hover:shadow-[0_0_15px_rgba(220,38,38,0.5)] cursor-pointer"
          >
            Book Test Drive
          </button>

          {/* Mobile Menu Icon */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden absolute top-full left-0 right-0 bg-black/95 border-b border-zinc-900 py-6 px-6 shadow-xl flex flex-col gap-4">
          {navigationItems.map((item) => (
            <button
              id={`mobile-nav-item-${item.id}`}
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`text-left text-sm font-semibold tracking-widest uppercase py-2 border-b border-zinc-900/50 ${
                activeTab === item.id ? 'text-white font-bold text-red-500' : 'text-zinc-400'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            id="mobile-book-toggle-btn"
            onClick={() => {
              onBookTestDrive();
              setMobileMenuOpen(false);
            }}
            className="w-full text-center text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white py-3 rounded-none mt-2"
          >
            Book Test Drive
          </button>
        </div>
      )}
    </header>
  );
}
