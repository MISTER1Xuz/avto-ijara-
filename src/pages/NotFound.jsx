import { Link } from 'react-router-dom';
import { ArrowLeft, Snowflake } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-xs">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
          <Snowflake className="w-7 h-7" />
        </div>
        <p className="font-mono-num text-sm font-semibold text-sky-700">404</p>
        <h1 className="font-display text-2xl font-bold text-slate-950">
          Sahifa topilmadi
        </h1>
        <p className="text-sm text-slate-600">
          Siz qidirayotgan sahifa ko'chirilgan yoki mavjud emas.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bosh sahifaga qaytish</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
