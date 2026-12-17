import { useState } from 'react';
import { CarFront, Heart, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/calculations.js';

export default function CarCard({
  car,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
  onAddToCart,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col">
      {/* Media Box (4:3 ratio, clean backdrop) */}
      <div
        onClick={() => onViewDetails(car)}
        className="relative aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer"
      >
        {!imgError && car.image ? (
          <img
            src={car.image}
            alt={car.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 flex flex-col items-center justify-center p-4 text-center">
            <CarFront className="w-10 h-10 text-slate-400 mb-2" />
            <span className="text-sm font-semibold text-slate-700">{car.name}</span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(car.id);
          }}
          aria-label={isFavorite ? "Sevimlilardan olish" : "Sevimlilarga qo'shish"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-lg flex items-center justify-center transition-colors backdrop-blur-md cursor-pointer ${
            isFavorite
              ? 'bg-rose-500 text-white shadow-sm'
              : 'bg-white/85 text-slate-600 hover:text-rose-600 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <span>{car.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{car.year}</span>
          <span aria-hidden="true">·</span>
          <span>{car.transmission || 'Avtomat'}</span>
        </div>

        <h3
          onClick={() => onViewDetails(car)}
          className="mt-1.5 font-display text-lg font-semibold text-slate-900 cursor-pointer hover:text-sky-700 transition-colors"
        >
          {car.name}
        </h3>

        <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
          {car.shortDesc || car.description}
        </p>

        {/* Price Baseline */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-2">
          <div>
            <span className="font-mono-num text-base font-semibold text-slate-950">
              {formatCurrency(car.dailyPrice)}
            </span>
            <span className="text-xs text-slate-500 ml-1">/ kun</span>
          </div>
          <span className="text-xs font-medium text-emerald-700">
            {car.status || 'Mavjud'}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(car)}
            className="px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            Batafsil
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(car, 1)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Savatga</span>
          </button>
        </div>
      </div>
    </article>
  );
}
