import React, { useState, useRef, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Upload, ImageIcon, LogOut, Gauge, DollarSign, Star, Search, CheckCircle, ArrowLeft, Car as CarIcon } from 'lucide-react';
import type { Car } from '../types';
import { generateId } from '../data-manager';

interface AdminDashboardProps {
  cars: Car[];
  onSave: (cars: Car[]) => void;
  onLogout: () => void;
}

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

let toastId = 0;

export default function AdminDashboard({ cars, onSave, onLogout }: AdminDashboardProps) {
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Top bar */}
      <header className="bg-black border-b border-zinc-900 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <a
            href="/"
            className="flex items-center gap-1.5 text-zinc-500 hover:text-white transition-colors text-xs cursor-pointer"
            title="Back to main site"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-mono tracking-wider">Main Site</span>
          </a>
          <span className="text-zinc-800">|</span>
          <span className="text-sm font-bold tracking-[0.2em] text-white">
            APEX <span className="text-red-600">LUXE</span>
          </span>
          <span className="hidden sm:inline text-[10px] text-zinc-600 font-mono tracking-widest uppercase">
            Admin Console
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-zinc-600 font-mono hidden sm:inline">{cars.length} vehicles</span>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-zinc-500 hover:text-red-500 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Fleet', value: cars.length, icon: CarIcon, color: 'text-blue-500', bg: 'bg-blue-950/30 border-blue-900/40' },
            { label: 'Featured', value: cars.filter(c => c.featured).length, icon: Star, color: 'text-amber-500', bg: 'bg-amber-950/30 border-amber-900/40' },
            { label: 'Avg HP', value: cars.length ? Math.round(cars.reduce((s, c) => s + c.hp, 0) / cars.length) : 0, icon: Gauge, color: 'text-red-500', bg: 'bg-red-950/30 border-red-900/40' },
            { label: 'Total Value', value: `$${(cars.reduce((s, c) => s + c.price, 0) / 1e6).toFixed(1)}M`, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-950/30 border-emerald-900/40' },
          ].map(stat => (
            <div key={stat.label} className={`${stat.bg} border p-4 flex items-center gap-4`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <div>
                <p className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">{stat.label}</p>
                <p className="text-xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by make, model..."
              className="w-full bg-zinc-900 border border-zinc-800 text-sm text-white pl-10 pr-4 py-2.5 rounded-none focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-600"
            />
          </div>
          <button
            onClick={() => { setEditingCar(null); setShowForm(true); }}
            className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Add Vehicle
          </button>
        </div>



      {/* Car grid */}
        {cars.length === 0 ? (
          <div className="bg-zinc-900/50 border border-zinc-900 p-16 text-center space-y-4">
            <CarIcon className="w-12 h-12 text-zinc-700 mx-auto" />
            <h3 className="text-base font-bold tracking-widest uppercase">Fleet Empty</h3>
            <p className="text-sm text-zinc-500 max-w-xs mx-auto">
              No vehicles in inventory. Add your first one.
            </p>
            <button
              onClick={() => { setEditingCar(null); setShowForm(true); }}
              className="text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 transition-colors cursor-pointer"
            >
              Add First Vehicle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cars
              .filter(c => !search || `${c.make} ${c.model} ${c.year}`.toLowerCase().includes(search.toLowerCase()))
              .map(car => (
                <div
                  key={car.id}
                  className="bg-zinc-900/50 border border-zinc-900 hover:border-zinc-700 transition-colors group"
                >
                  {/* Image */}
                  <div className="h-40 bg-zinc-900 relative overflow-hidden">
                    {car.image ? (
                      <img
                        src={car.image}
                        alt={`${car.make} ${car.model}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = ''; }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-700">
                        <ImageIcon className="w-8 h-8" />
                      </div>
                    )}
                    {car.featured && (
                      <span className="absolute top-2 left-2 bg-red-600 text-white text-[8px] font-bold tracking-widest uppercase px-1.5 py-0.5">Featured</span>
                    )}
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => { e.stopPropagation(); setEditingCar(car); setShowForm(true); }}
                        className="p-1.5 bg-black/80 hover:bg-red-600 text-white transition-colors cursor-pointer"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setDeleteId(car.id); }}
                        className="p-1.5 bg-black/80 hover:bg-red-700 text-white transition-colors cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <span className="text-[9px] font-bold tracking-wider text-red-500 uppercase block">{car.make}</span>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wide truncate">{car.model}</h3>
                      </div>
                      <span className="text-xs text-zinc-600 font-mono">{car.year}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-zinc-500 font-mono mt-2">
                      <span>{car.hp} HP</span>
                      <span>0-60 {car.acceleration}</span>
                      <span>${car.price.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] text-zinc-600 font-mono mt-1">
                      <span className="uppercase">{car.bodyStyle}</span>
                      <span className="uppercase">{car.fuelType}</span>
                      <span>{car.mileage.toLocaleString()} mi</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="bg-zinc-950 border border-zinc-900 p-6 max-w-sm w-full shadow-2xl space-y-4">
            <h3 className="text-sm font-bold tracking-widest uppercase">Remove Vehicle?</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              This will permanently delete this vehicle from the fleet.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 text-xs font-bold tracking-widest uppercase border border-zinc-800 text-zinc-300 py-2.5 hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSave(cars.filter(c => c.id !== deleteId));
                  setDeleteId(null);
                  toast('Vehicle removed');
                }}
                className="flex-1 text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white py-2.5 transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit form modal */}
      {showForm && (
        <CarFormModal
          cars={cars}
          onSave={(updated) => {
            onSave(updated);
            setShowForm(false);
            toast(editingCar ? 'Vehicle updated' : 'Vehicle added to fleet');
          }}
          onClose={() => { setShowForm(false); setEditingCar(null); }}
          editCar={editingCar}
        />
      )}

      {/* Toast notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-widest uppercase shadow-2xl animate-fade-in ${
              t.type === 'success' ? 'bg-emerald-900/90 border border-emerald-700 text-emerald-300' : 'bg-red-900/90 border border-red-700 text-red-300'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Car form modal - extracted for cleaner code */
function CarFormModal({
  cars,
  onSave,
  onClose,
  editCar,
}: {
  cars: Car[];
  onSave: (cars: Car[]) => void;
  onClose: () => void;
  editCar: Car | null;
}) {
  const [make, setMake] = useState(editCar?.make || '');
  const [model, setModel] = useState(editCar?.model || '');
  const [year, setYear] = useState(editCar?.year || new Date().getFullYear());
  const [price, setPrice] = useState(editCar?.price || 0);
  const [mileage, setMileage] = useState(editCar?.mileage || 0);
  const [hp, setHp] = useState(editCar?.hp || 0);
  const [acceleration, setAcceleration] = useState(editCar?.acceleration || '');
  const [engine, setEngine] = useState(editCar?.engine || '');
  const [bodyStyle, setBodyStyle] = useState(editCar?.bodyStyle || 'Coupe');
  const [fuelType, setFuelType] = useState(editCar?.fuelType || 'Gasoline');
  const [topSpeed, setTopSpeed] = useState(editCar?.topSpeed || '');
  const [torque, setTorque] = useState(editCar?.torque || '');
  const [transmission, setTransmission] = useState(editCar?.transmission || '');
  const [weight, setWeight] = useState(editCar?.weight || '');
  const [featured, setFeatured] = useState(editCar?.featured || false);
  const [image, setImage] = useState(editCar?.image || '');
  const [preview, setPreview] = useState(editCar?.image || null);
  const [imgSource, setImgSource] = useState<'url' | 'file'>('url');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editCar) {
      setMake(editCar.make);
      setModel(editCar.model);
      setYear(editCar.year);
      setPrice(editCar.price);
      setMileage(editCar.mileage);
      setHp(editCar.hp);
      setAcceleration(editCar.acceleration);
      setEngine(editCar.engine);
      setBodyStyle(editCar.bodyStyle);
      setFuelType(editCar.fuelType);
      setTopSpeed(editCar.topSpeed || '');
      setTorque(editCar.torque || '');
      setTransmission(editCar.transmission || '');
      setWeight(editCar.weight || '');
      setFeatured(editCar.featured);
      setImage(editCar.image);
      setPreview(editCar.image);
    }
  }, [editCar]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!make.trim()) e.make = 'Required';
    if (!model.trim()) e.model = 'Required';
    if (!engine.trim()) e.engine = 'Required';
    if (!acceleration.trim()) e.acceleration = 'Required';
    if (price <= 0) e.price = 'Must be > 0';
    if (hp <= 0) e.hp = 'Must be > 0';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const carData: Car = {
      id: editCar ? editCar.id : generateId(make, model, year),
      make: make.trim(),
      model: model.trim(),
      year,
      price,
      mileage,
      acceleration: acceleration.trim(),
      hp,
      bodyStyle: bodyStyle as Car['bodyStyle'],
      fuelType: fuelType as Car['fuelType'],
      image,
      engine: engine.trim(),
      topSpeed: topSpeed || undefined,
      torque: torque || undefined,
      transmission: transmission || undefined,
      weight: weight || undefined,
      featured,
    };

    if (!editCar && cars.some(c => c.id === carData.id)) {
      alert('A vehicle with this make/model/year already exists.');
      return;
    }

    const updated = editCar
      ? cars.map(c => c.id === carData.id ? carData : c)
      : [...cars, carData];

    onSave(updated);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setImage(dataUrl);
      setPreview(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const isLargeImage = image.startsWith('data:') && image.length > 100000;

  const inputClass = (field: string) =>
    `w-full bg-zinc-900 border ${errors[field] ? 'border-red-700' : 'border-zinc-800'} text-sm text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-600`;

  const labelClass = 'text-[10px] font-bold tracking-widest uppercase text-zinc-500 block mb-1';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-900 shadow-2xl overflow-y-auto max-h-[90vh]">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-950 border-b border-zinc-900 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <span className="text-[9px] font-bold tracking-widest text-red-500 uppercase block">
              {editCar ? 'Edit Vehicle' : 'New Vehicle'}
            </span>
            <h2 className="text-base font-bold uppercase tracking-tight text-white">
              {editCar ? `${editCar.make} ${editCar.model}` : 'Add to Fleet'}
            </h2>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Section: Basic Info */}
          <div>
            <h3 className="text-[9px] font-bold tracking-widest text-zinc-600 uppercase mb-3 border-b border-zinc-900 pb-2">Basic Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Manufacturer</label>
                <input type="text" value={make} onChange={e => setMake(e.target.value)} placeholder="e.g. Ferrari" className={inputClass('make')} />
              </div>
              <div>
                <label className={labelClass}>Model</label>
                <input type="text" value={model} onChange={e => setModel(e.target.value)} placeholder="e.g. F8 Tributo" className={inputClass('model')} />
              </div>
              <div>
                <label className={labelClass}>Year</label>
                <input type="number" value={year} onChange={e => setYear(parseInt(e.target.value) || new Date().getFullYear())} className={inputClass('year')} />
              </div>
              <div>
                <label className={labelClass}>Body Style</label>
                <select value={bodyStyle} onChange={e => setBodyStyle(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 text-sm text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600 cursor-pointer">
                  <option value="Coupe">Coupe</option>
                  <option value="Spyder">Spyder</option>
                  <option value="GT">GT</option>
                  <option value="SUV">SUV</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Fuel Type</label>
                <select value={fuelType} onChange={e => setFuelType(e.target.value)} className="w-full bg-zinc-900 border border-zinc-800 text-sm text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600 cursor-pointer">
                  <option value="Gasoline">Gasoline</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>
              <div className="flex items-end pb-2.5">
                <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer select-none">
                  <input type="checkbox" checked={featured} onChange={e => setFeatured(e.target.checked)} className="w-4 h-4 rounded-none bg-zinc-900 border-zinc-800 text-red-600 focus:ring-0 cursor-pointer" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Featured Vehicle</span>
                </label>
              </div>
            </div>
          </div>

          {/* Section: Performance */}
          <div>
            <h3 className="text-[9px] font-bold tracking-widest text-zinc-600 uppercase mb-3 border-b border-zinc-900 pb-2">Performance</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>Horsepower</label>
                <input type="number" value={hp} onChange={e => setHp(parseInt(e.target.value) || 0)} className={inputClass('hp')} />
              </div>
              <div>
                <label className={labelClass}>0-60 MPH</label>
                <input type="text" value={acceleration} onChange={e => setAcceleration(e.target.value)} placeholder="e.g. 2.9s" className={inputClass('acceleration')} />
              </div>
              <div>
                <label className={labelClass}>Top Speed</label>
                <input type="text" value={topSpeed} onChange={e => setTopSpeed(e.target.value)} placeholder="e.g. 211 mph" className={inputClass('topSpeed')} />
              </div>
              <div>
                <label className={labelClass}>Engine</label>
                <input type="text" value={engine} onChange={e => setEngine(e.target.value)} placeholder="e.g. 3.9L Twin-Turbo V8" className={inputClass('engine')} />
              </div>
              <div>
                <label className={labelClass}>Torque</label>
                <input type="text" value={torque} onChange={e => setTorque(e.target.value)} placeholder="e.g. 770 Nm @ 3250 rpm" className={inputClass('torque')} />
              </div>
              <div>
                <label className={labelClass}>Transmission</label>
                <input type="text" value={transmission} onChange={e => setTransmission(e.target.value)} placeholder="e.g. 7-Speed DCT" className={inputClass('transmission')} />
              </div>
            </div>
          </div>

          {/* Section: Details */}
          <div>
            <h3 className="text-[9px] font-bold tracking-widest text-zinc-600 uppercase mb-3 border-b border-zinc-900 pb-2">Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Price ($)</label>
                <input type="number" value={price} onChange={e => setPrice(parseInt(e.target.value) || 0)} className={inputClass('price')} />
              </div>
              <div>
                <label className={labelClass}>Mileage (mi)</label>
                <input type="number" value={mileage} onChange={e => setMileage(parseInt(e.target.value) || 0)} className={inputClass('mileage')} />
              </div>
              <div>
                <label className={labelClass}>Weight</label>
                <input type="text" value={weight} onChange={e => setWeight(e.target.value)} placeholder="e.g. 1,435 kg" className={inputClass('weight')} />
              </div>
            </div>
          </div>

          {/* Section: Image */}
          <div>
            <h3 className="text-[9px] font-bold tracking-widest text-zinc-600 uppercase mb-3 border-b border-zinc-900 pb-2">Vehicle Image</h3>
            <div className="flex gap-2 mb-3">
              <button onClick={() => setImgSource('url')} className={`text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 border transition-colors cursor-pointer ${imgSource === 'url' ? 'border-red-600 text-white bg-red-600/10' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}>URL</button>
              <button onClick={() => setImgSource('file')} className={`text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 border transition-colors cursor-pointer ${imgSource === 'file' ? 'border-red-600 text-white bg-red-600/10' : 'border-zinc-800 text-zinc-500 hover:text-white'}`}>Upload</button>
            </div>
            {imgSource === 'url' ? (
              <input type="text" value={image} onChange={e => { setImage(e.target.value); setPreview(e.target.value || null); }} placeholder="Paste image URL..." className={inputClass('image')} />
            ) : (
              <div>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
                <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase border border-zinc-800 text-zinc-300 px-4 py-2.5 hover:bg-zinc-900 transition-colors cursor-pointer">
                  <Upload className="w-4 h-4" /> Choose File
                </button>
                <p className="text-[9px] text-zinc-600 mt-1">Max ~500KB recommended</p>
              </div>
            )}
            {isLargeImage && (
              <p className="text-[9px] text-amber-500 mt-1 flex items-center gap-1">Large image (~{(image.length / 1024).toFixed(0)} KB). URLs are more efficient.</p>
            )}
            {preview && (
              <div className="relative w-full h-44 bg-zinc-900 border border-zinc-800 overflow-hidden mt-3">
                <img src={preview} alt="Preview" className="w-full h-full object-contain" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-zinc-950 border-t border-zinc-900 px-6 py-4 flex gap-3">
          <button onClick={onClose} className="flex-1 text-xs font-bold tracking-widest uppercase border border-zinc-800 text-zinc-300 py-3 hover:bg-zinc-900 transition-colors cursor-pointer">
            Cancel
          </button>
          <button onClick={handleSubmit} className="flex-1 text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white py-3 transition-colors cursor-pointer">
            {editCar ? 'Save Changes' : 'Add to Fleet'}
          </button>
        </div>
      </div>
    </div>
  );
}
