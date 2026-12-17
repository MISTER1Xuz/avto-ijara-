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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in bg-white rounded-3xl border border-zinc-200 shadow-2xl max-w-4xl w-full overflow-hidden max-h-[92vh] overflow-y-auto"
      >
        {/* Top Image Banner */}
        <div className="relative h-64 sm:h-80 bg-zinc-100">
          {!imgError && car.image ? (
            <img
              src={car.image}
              alt={car.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-zinc-100 flex flex-col items-center justify-center">
              <CarFront className="w-16 h-16 text-zinc-400 mb-2" />
              <span className="text-base font-semibold text-zinc-700">
                {car.name}
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Modalni yopish"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-zinc-900 flex items-center justify-center shadow hover:bg-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <p className="text-xs font-medium text-blue-300">
                {car.category} · {car.year} · {car.status || 'Mavjud'}
              </p>
              <h2
                id="car-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold"
              >
                {car.name}
              </h2>
            </div>
            <div className="text-right">
              <p className="font-mono-num text-xl sm:text-2xl font-bold">
                {formatCurrency(car.dailyPrice)}
              </p>
              <p className="text-xs text-zinc-300">kunlik tarif</p>
            </div>
          </div>
        </div>

        {/* Bottom Details & Calculator */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-5">
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {car.description}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-zinc-100 text-xs font-medium text-zinc-700">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70">
                <Settings2 className="w-4 h-4 text-blue-600" />
                <span>{car.transmission || 'Avtomat'}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70">
                <Fuel className="w-4 h-4 text-blue-600" />
                <span>{car.fuel || 'Benzin'}</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200/70">
                <Users className="w-4 h-4 text-blue-600" />
                <span>{car.seats || 5} o'rindiq</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50/70 border border-blue-200/70 text-blue-900">
                <Snowflake className="w-4 h-4 text-blue-600" />
                <span>Qishki paket tayyor</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-zinc-50 rounded-2xl border border-zinc-200 p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <label
                htmlFor="rental-days-input"
                className="block text-xs font-semibold text-zinc-700"
              >
                Ijara kunlari sonini tanlang
              </label>

              <div className="flex items-center justify-between border border-zinc-300 rounded-xl overflow-hidden bg-white">
                <button
                  type="button"
                  onClick={() => handleDaysChange(days - 1)}
                  disabled={days <= 1}
                  aria-label="Kunni kamaytirish"
                  className="w-11 h-11 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 cursor-pointer"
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
                  className="w-20 h-11 text-center text-base font-bold font-mono-num bg-white text-zinc-950 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleDaysChange(days + 1)}
                  aria-label="Kunni oshirish"
                  className="w-11 h-11 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-zinc-200">
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-600">
                  Jami summa ({days} kun)
                </span>
                <span className="font-mono-num text-xl font-bold text-zinc-950">
                  {formatCurrency(totalPrice)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(car, days);
                  onClose();
                }}
                className="w-full py-3.5 px-5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Add to Cart (Savatga qo'shish)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
