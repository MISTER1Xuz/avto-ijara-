import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, KeyRound, Snowflake } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { validateLoginForm, validateRegisterForm } from '../utils/validation.js';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const { login, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const fromPath = location.state?.from?.pathname;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setErrors({});
    setServerError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');

    if (mode === 'login') {
      const validationErrors = validateLoginForm(form);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setErrors({});
      const result = login(form.email, form.password);
      if (!result.success) {
        setServerError(result.error);
        showToast(result.error, 'error');
        return;
      }
      showToast("Muvaffaqiyatli o'tildi!", 'success');
      if (result.user.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(fromPath || '/', { replace: true });
      }
      return;
    }

    const validationErrors = validateRegisterForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    const result = register(form);
    if (!result.success) {
      setServerError(result.error);
      showToast(result.error, 'error');
      return;
    }
    showToast("Muvaffaqiyatli o'tildi!", 'success');
    navigate('/', { replace: true });
  };

  const fillAdminDemo = () => {
    setMode('login');
    setErrors({});
    setServerError('');
    setForm((prev) => ({
      ...prev,
      email: 'allsher@gmail.com',
      password: '123456789',
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 relative flex flex-col justify-between p-6 sm:p-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.22),_transparent_55%)] pointer-events-none" />

      <header className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-2xl font-extrabold text-white tracking-tight"
        >
          AvtoIjara
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Katalogga qaytish</span>
        </Link>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center py-10">
        <div className="w-full max-w-md bg-white rounded-3xl border border-zinc-200 shadow-2xl p-7 sm:p-9 space-y-6">
          <div className="space-y-1 text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600">
              <Snowflake className="w-3.5 h-3.5" />
              <span>AvtoIjara Kabineti</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold text-zinc-950">
              {mode === 'login' ? 'Xush kelibsiz!' : 'Yangi hisob ochish'}
            </h1>
            <p className="text-xs text-zinc-500">
              {mode === 'login'
                ? 'Davom etish uchun hisobingizga kiring.'
                : "Ro'yxatdan o'tish uchun ma'lumotlaringizni kiriting."}
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 bg-zinc-100 rounded-full">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`py-2 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Kirish
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`py-2 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-zinc-950 text-white'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Ro'yxatdan o'tish
            </button>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
            >
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Ismingiz
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Masalan: Dilshod Rahimov"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-zinc-700 mb-1"
              >
                Email manzil
              </label>
              <input
                id="auth-email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((p) => ({ ...p, email: e.target.value }))
                }
                placeholder="email@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
              )}
            </div>

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-phone"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Telefon raqam
                </label>
                <input
                  id="auth-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-mono-num text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-zinc-700 mb-1"
              >
                Parol
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, password: e.target.value }))
                  }
                  placeholder="••••••••"
                  className="w-full pl-4 pr-11 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? 'Parolni yashirish' : "Parolni ko'rsatish"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-800 p-1 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-600">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-full bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              {mode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
            </button>
          </form>

          <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
            <div className="text-xs text-zinc-500">
              <p className="font-semibold text-zinc-800 flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                <span>Admin kirish:</span>
              </p>
              <p className="font-mono-num">allsher@gmail.com / 123456789</p>
            </div>
            <button
              type="button"
              onClick={fillAdminDemo}
              className="px-3.5 py-1.5 rounded-full bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
            >
              To'ldirish
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} AvtoIjara Platformasi
      </footer>
    </div>
  );
}
