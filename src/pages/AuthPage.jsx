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

    // Register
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
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      {/* Left Visual Showcase */}
      <div className="relative lg:w-1/2 bg-slate-950 text-white p-8 sm:p-12 flex flex-col justify-between overflow-hidden min-h-[260px]">
        <img
          src="/src/assets/images/hero_winter_luxury_car_1797525790717.jpg"
          alt="AvtoIjara qishki avtopark"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/40" />

        <div className="relative z-10 flex items-center justify-between">
          <Link
            to="/"
            className="font-display text-2xl font-bold text-white tracking-tight"
          >
            AvtoIjara
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bosh sahifaga</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md space-y-3 my-8 lg:my-0">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
            <Snowflake className="w-4 h-4" />
            <span>Qishki mavsum xizmati</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
            Tezkor bron qilish va shaxsiy boshqaruv kabineti
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Ro'yxatdan o'ting, sevimli avtomobillaringizni saqlang va ijara
            arizalarini real vaqtda kuzating.
          </p>
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Kirish
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ro'yxatdan o'tish
            </button>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">
              {mode === 'login' ? 'Akkauntga kirish' : 'Yangi akkaunt yaratish'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {mode === 'login'
                ? 'Email va parolingizni kiriting.'
                : "Quyidagi ma'lumotlarni to'ldiring."}
            </p>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
            >
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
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
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-medium text-slate-700 mb-1.5"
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
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
              )}
            </div>

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-phone"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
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
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono-num text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-medium text-slate-700 mb-1.5"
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
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? 'Parolni yashirish' : "Parolni ko'rsatish"
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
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
              className="w-full py-3 px-4 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              {mode === 'login' ? 'Kirish' : "Ro'yxatdan o'tish"}
            </button>
          </form>

          {/* Admin Demo Access Helper */}
          <div className="pt-4 border-t border-slate-100">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-center justify-between gap-3">
              <div className="text-xs text-slate-600 space-y-0.5">
                <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-sky-600" />
                  <span>Admin demo kirish</span>
                </p>
                <p className="font-mono-num">allsher@gmail.com / 123456789</p>
              </div>
              <button
                type="button"
                onClick={fillAdminDemo}
                className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                To'ldirish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
