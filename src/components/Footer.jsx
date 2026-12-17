import { Link } from 'react-router-dom';
import { Download, Snowflake } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Footer() {
  const { preferences, updatePreferences } = useAuth();
  const snowfallOn = preferences?.snowfallEnabled !== false;

  return (
    <footer className="bg-zinc-100 text-zinc-700 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              className="font-display text-2xl font-extrabold text-zinc-950 tracking-tight inline-block"
            >
              AvtoIjara
            </Link>
            <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
              Qishki mavsum uchun maxsus tayyorlangan zamonaviy avtopark.
              Shaffof kunlik tariflar, to'liq sug'urta va qulay onlayn band
              qilish xizmati.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ snowfallEnabled: !snowfallOn })
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-300 bg-white text-xs font-semibold text-zinc-800 hover:border-zinc-900 transition-colors cursor-pointer"
              >
                <Snowflake className="w-3.5 h-3.5 text-blue-600" />
                <span>
                  {snowfallOn ? "Qorni o'chirish" : 'Qorni yoqish'}
                </span>
              </button>
              <a
                href="/avtoijara-project.zip"
                download="avtoijara-project.zip"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Loyihani yuklab olish (ZIP)</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold text-zinc-950">
              Navigatsiya
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li>
                <a href="#katalog" className="hover:text-blue-600 transition-colors">
                  Avtomobillar katalogi
                </a>
              </li>
              <li>
                <Link to="/add" className="hover:text-blue-600 transition-colors">
                  Mashina taklif qilish
                </Link>
              </li>
              <li>
                <Link to="/auth" className="hover:text-blue-600 transition-colors">
                  Kirish / Ro'yxatdan o'tish
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold text-zinc-950">
              Manzil va aloqa
            </h4>
            <ul className="space-y-2 text-sm text-zinc-600">
              <li>Toshkent sh., Amir Temur ko'chasi, 108</li>
              <li className="font-mono-num font-medium text-zinc-900">
                +998 71 200 45 67
              </li>
              <li>info@avtoijara.uz</li>
              <li>Ish vaqti: 08:00 — 23:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} AvtoIjara. Barcha huquqlar himoyalangan.</p>
          <p>Qishki avtomobil ijarasi platformasi</p>
        </div>
      </div>
    </footer>
  );
}
