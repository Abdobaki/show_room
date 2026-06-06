import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, CheckCircle2, ShieldCheck, Car } from 'lucide-react';
import { Car as CarType, TestDriveBooking } from '../types';
import { INITIAL_CARS } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedCar?: CarType | null;
}

export default function BookingModal({ isOpen, onClose, preSelectedCar }: BookingModalProps) {
  const [carsList] = useState<CarType[]>(INITIAL_CARS);
  const [selectedCarId, setSelectedCarId] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedBookingDetails, setConfirmedBookingDetails] = useState<TestDriveBooking | null>(null);

  // Auto-populate when preselected car has been opened/passed
  useEffect(() => {
    if (preSelectedCar) {
      setSelectedCarId(preSelectedCar.id);
    } else if (carsList.length > 0) {
      setSelectedCarId(carsList[0].id);
    }
  }, [preSelectedCar, carsList]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !preferredDate || !preferredTime) {
      alert('Please fully complete all critical registration details.');
      return;
    }

    const matchedCar = carsList.find(c => c.id === selectedCarId);
    
    const newBooking: TestDriveBooking = {
      id: "bk-" + Math.random().toString(36).substr(2, 9),
      carId: selectedCarId,
      carName: matchedCar ? `${matchedCar.make} ${matchedCar.model}` : "APEX Custom Fleet Specs",
      fullName,
      email,
      phone,
      preferredDate,
      preferredTime,
      specialRequests,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    // Load existing list & concat
    const existingStr = localStorage.getItem('apex_test_drive_bookings');
    let historical: TestDriveBooking[] = [];
    if (existingStr) {
      try {
        historical = JSON.parse(existingStr);
      } catch (err) {
        console.error(err);
      }
    }
    historical.push(newBooking);
    localStorage.setItem('apex_test_drive_bookings', JSON.stringify(historical));

    setConfirmedBookingDetails(newBooking);
    setBookingConfirmed(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setPreferredTime('');
    setSpecialRequests('');
    setBookingConfirmed(false);
    setConfirmedBookingDetails(null);
    onClose();
  };

  return (
    <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fade-in">
      <div id="booking-modal-container" className="relative w-full max-w-lg bg-zinc-950 border border-zinc-900 p-6 sm:p-8 text-white shadow-2xl overflow-y-auto max-h-[90vh]">
        
        {/* Close Switch */}
        <button
          id="close-booking-modal-btn"
          onClick={handleReset}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!bookingConfirmed ? (
          <form id="booking-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5 border-b border-zinc-900 pb-4">
              <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase block">DYNAMIC PERFORMANCE ALLOCATION</span>
              <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight">SCHEDULE FLIGHT TEST</h2>
            </div>

            {/* Car Pick Dropdown */}
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Select Vehicle Core</label>
              <select
                id="booking-select-car"
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs font-bold text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600 cursor-pointer"
              >
                {carsList.map(c => (
                  <option key={c.id} value={c.id} className="bg-black text-white py-1">
                    {c.year} {c.make} {c.model} (${c.price.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>

            {/* Individual details */}
            <div className="space-y-3">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Identity / Coordinates</label>
              <div className="grid grid-cols-1 gap-3">
                <input
                  id="booking-input-name"
                  type="text"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600"
                />
                <input
                  id="booking-input-email"
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600"
                />
                <input
                  id="booking-input-phone"
                  type="tel"
                  placeholder="Direct Connection Line (Phone)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white px-3 py-2.5 rounded-none focus:outline-none focus:border-red-600"
                />
              </div>
            </div>

            {/* Day / Hour picker */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-red-500" /> Date Alignment
                </label>
                <input
                  id="booking-input-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 px-3 py-2 rounded-none focus:outline-none focus:border-red-600 focus:text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block flex items-center gap-1">
                  <Clock className="w-3 h-3 text-red-500" /> Hour Appointment
                </label>
                <input
                  id="booking-input-time"
                  type="time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 px-3 py-2 rounded-none focus:outline-none focus:border-red-600 focus:text-white"
                />
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-2">
              <label className="text-[10px] font-black tracking-widest uppercase text-zinc-550 block">Conveyance / Concierge Requests</label>
              <textarea
                id="booking-textarea-requests"
                rows={3}
                placeholder="E.g., track-driver telemetric coaching preference, CPO warranty evaluation, financial custom quotes..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs text-white p-3 rounded-none focus:outline-none focus:border-red-600"
              />
            </div>

            {/* Submit Action Block */}
            <button
              id="booking-submit-confirm-btn"
              type="submit"
              className="w-full text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white py-3.5 transition-colors duration-200 cursor-pointer text-center"
            >
              Verify Credentials & Secure Drive
            </button>
          </form>
        ) : (
          <div id="booking-success-receipt" className="text-center py-6 space-y-6">
            <div className="inline-flex p-4 bg-emerald-950/40 rounded-full border border-emerald-900/60 text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">ALLOCATION REGISTERED</h2>
              <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm mx-auto">
                Your flight test request has been secured on the central grid. Our luxury concierge desk will verify licensing credentials and align the telemetry crew within 2 hours.
              </p>
            </div>

            {/* Ticket info sheet */}
            <div className="bg-zinc-900 border border-zinc-850 p-4 text-left space-y-3 font-mono">
              <div className="text-[9px] text-zinc-500 border-b border-zinc-800 pb-2 flex justify-between uppercase">
                <span>CONDUIT RECORDING</span>
                <span className="text-emerald-400">STATUS: QUEUED</span>
              </div>
              <p className="text-xs text-zinc-350">ALLOCATION UNIT: <span className="text-white font-bold">{confirmedBookingDetails?.carName}</span></p>
              <p className="text-xs text-zinc-350">APPLICANT CODES: <span className="text-white font-bold">{confirmedBookingDetails?.fullName}</span></p>
              <p className="text-xs text-zinc-350">CHASSIS INTERLOCK: <span className="text-white font-bold">{confirmedBookingDetails?.preferredDate} @ {confirmedBookingDetails?.preferredTime}</span></p>
              <div className="text-[9px] text-zinc-500 pt-1 border-t border-zinc-800 uppercase flex justify-between">
                <span>TX CODES</span>
                <span>{confirmedBookingDetails?.id}</span>
              </div>
            </div>

            <button
              id="booking-dismiss-btn"
              onClick={handleReset}
              className="w-full text-xs font-bold tracking-widest bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 py-3 text-center uppercase cursor-pointer"
            >
              Exit Reception Port
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
