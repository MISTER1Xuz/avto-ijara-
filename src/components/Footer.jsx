import { Link } from 'react-router-dom';
import { Download, Snowflake } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Footer() {
  const { preferences, updatePreferences } = useAuth();
  const snowfallOn = preferences?.snowfallEnabled !== false;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-3">
            <Link
              to="/"
              className="font-display text-xl font-bold text-white tracking-tight inline-block"
            >
              AvtoIjara
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Toshkent va O'zbekiston bo'ylab qishki mavsumga to'liq tayyorlangan
              ishonchli avtomobillar ijarasi. Shaffof narxlar, tezkor
              rasmiylashtirish va 24/7 mijozlarni qo'llab-quvvatlash.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ snowfallEnabled: !snowfallOn })
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-800 bg-slate-900 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Snowflake className="w-3.5 h-3.5 text-sky-400" />
                <span>
                  {snowfallOn ? "Qor effektini o'chirish" : 'Qor effektini yoqish'}
                </span>
              </button>
              <a
                href="/avtoijara-project.zip"
                download="avtoijara-project.zip"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-800 bg-slate-900 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-sky-400" />
                <span>Loyihani yuklab olish (ZIP)</span>
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Platforma</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#katalog" className="hover:text-white transition-colors">
                  Avtomobillar katalogi
                </a>
              </li>
              <li>
                <Link to="/add" className="hover:text-white transition-colors">
                  Avtomobil taklif qilish
                </Link>
              </li>
              <li>
                <Link to="/auth" className="hover:text-white transition-colors">
                  Shaxsiy kabinet
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white">Bog'lanish</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Toshkent sh., Amir Temur ko'chasi, 108</li>
              <li className="font-mono-num">+998 71 200 45 67</li>
              <li>info@avtoijara.uz</li>
              <li>Har kuni: 08:00 — 23:00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AvtoIjara. Barcha huquqlar himoyalangan.</p>
          <p>Qishki mavsum xavfsizlik standartlari asosida xizmat ko'rsatiladi.</p>
        </div>
      </div>
    </footer>
  );
}
