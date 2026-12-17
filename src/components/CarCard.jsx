import { useState } from 'react';
import { ArrowUpRight, CarFront, Heart, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/calculations.js';

export default function CarCard({
  car,
  isFavorite,
  onToggleFavorite,
  onViewDetails,
  onAddToCart,
  layout = 'grid',
}) {
  const [imgError, setImgError] = useState(false);

  const isHorizontal = layout === 'list';

  return (
    <article
      className={`group bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all duration-200 hover:border-blue-500/60 hover:shadow-xl hover:shadow-zinc-200/60 ${
        isHorizontal ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
    >
      {/* Image Box */}
      <div
        onClick={() => onViewDetails(car)}
        className={`relative bg-zinc-100 overflow-hidden cursor-pointer ${
          isHorizontal
            ? 'sm:w-72 shrink-0 aspect-[4/3] sm:aspect-auto'
            : 'aspect-[4/3]'
        }`}
      >
        {!imgError && car.image ? (
          <img
            src={car.image}
            alt={car.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-zinc-100 via-blue-50 to-zinc-200 flex flex-col items-center justify-center p-4 text-center">
            <CarFront className="w-10 h-10 text-zinc-400 mb-2" />
            <span className="text-sm font-semibold text-zinc-700">{car.name}</span>
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(car.id);
          }}
          aria-label={isFavorite ? "Sevimlilardan olish" : "Sevimlilarga qo'shish"}
          className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors backdrop-blur-md cursor-pointer ${
            isFavorite
              ? 'bg-rose-500 text-white shadow'
              : 'bg-white/90 text-zinc-700 hover:text-rose-600'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-semibold">{car.category}</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums">{car.year}</span>
            </div>
            <span className="text-emerald-700 font-semibold">
              {car.status || 'Mavjud'}
            </span>
          </div>

          <h3
            onClick={() => onViewDetails(car)}
            className="mt-2 font-display text-xl font-bold text-zinc-950 cursor-pointer group-hover:text-blue-600 transition-colors"
          >
            {car.name}
          </h3>

          <p className="mt-1.5 text-sm text-zinc-600 line-clamp-2 leading-relaxed">
            {car.shortDesc || car.description}
          </p>

          {/* Compact Hairline Spec Row */}
          <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center gap-3 text-xs text-zinc-500">
            <span>{car.transmission || 'Avtomat'}</span>
            <span aria-hidden="true">·</span>
            <span>{car.fuel || 'Benzin'}</span>
            <span aria-hidden="true">·</span>
            <span>{car.seats || 5} o'rindiq</span>
          </div>
        </div>

        {/* Footer Price + Actions */}
        <div className="mt-5 pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-num text-lg font-bold text-zinc-950">
              {formatCurrency(car.dailyPrice)}
            </span>
            <span className="text-xs text-zinc-500 ml-1">/ kun</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(car)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full border border-zinc-200 text-xs font-semibold text-zinc-800 hover:border-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Batafsil</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(car, 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Savatga</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
