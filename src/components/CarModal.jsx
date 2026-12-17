import { useEffect, useState } from 'react';
import {
  CarFront,
  Fuel,
  Minus,
  Plus,
  Settings2,
  Snowflake,
  Users,
  X,
} from 'lucide-react';
import { calculateTotalPrice, formatCurrency } from '../utils/calculations.js';

export default function CarModal({ car, isOpen, onClose, onAddToCart }) {
  const [days, setDays] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDays(1);
      setImgError(false);
    }
  }, [isOpen, car]);

  if (!isOpen || !car) return null;

  const totalPrice = calculateTotalPrice(car.dailyPrice, days);

  const handleDaysChange = (nextVal) => {
    const parsed = parseInt(nextVal, 10);
    if (Number.isNaN(parsed) || parsed < 1) {
      setDays(1);
    } else {
      setDays(Math.min(365, parsed));
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
      >
        {/* Left Image Pane */}
        <div className="relative bg-slate-100 min-h-[260px] md:min-h-full">
          {!imgError && car.image ? (
            <img
              src={car.image}
              alt={car.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 flex flex-col items-center justify-center p-8">
              <CarFront className="w-16 h-16 text-slate-400 mb-3" />
              <span className="text-base font-semibold text-slate-700">
                {car.name}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Modalni yopish"
            className="md:hidden absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/90 text-slate-800 flex items-center justify-center shadow"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Right Details & Calculator */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span>{car.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{car.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-700">{car.status || 'Mavjud'}</span>
                </div>
                <h2
                  id="car-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-950"
                >
                  {car.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Modalni yopish"
                className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-mono-num text-2xl font-bold text-sky-700">
                {formatCurrency(car.dailyPrice)}
              </span>
              <span className="text-sm text-slate-500">/ kun</span>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {car.description}
            </p>

            {/* Specs Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-slate-400" />
                <span>{car.transmission || 'Avtomat'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Fuel className="w-4 h-4 text-slate-400" />
                <span>{car.fuel || 'Benzin'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-400" />
                <span>{car.seats || 5} o'rindiq</span>
              </div>
              <div className="flex items-center gap-2">
                <Snowflake className="w-4 h-4 text-sky-600" />
                <span>Qishki paket tayyor</span>
              </div>
            </div>
          </div>

          {/* Rental Days & Total Calculator */}
          <div className="mt-6 pt-5 border-t border-slate-200 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <label
                htmlFor="rental-days-input"
                className="text-sm font-medium text-slate-700"
              >
                Ijara kunlari soni
              </label>

              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <button
                  type="button"
                  onClick={() => handleDaysChange(days - 1)}
                  disabled={days <= 1}
                  aria-label="Kunni kamaytirish"
                  className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  id="rental-days-input"
                  type="number"
                  min={1}
                  max={365}
                  value={days}
                  onChange={(e) => handleDaysChange(e.target.value)}
                  className="w-14 h-9 text-center text-sm font-semibold font-mono-num bg-white border-x border-slate-200 text-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleDaysChange(days + 1)}
                  aria-label="Kunni oshirish"
                  className="w-9 h-9 flex items-center justify-center text-slate-700 hover:bg-slate-200 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
              <span className="text-sm text-slate-600">
                Jami summa ({days} kun):
              </span>
              <span className="font-mono-num text-lg font-bold text-slate-950">
                {formatCurrency(totalPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(car, days);
                onClose();
              }}
              className="w-full py-3 px-5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              Savatga qo'shish (Add to Cart)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
