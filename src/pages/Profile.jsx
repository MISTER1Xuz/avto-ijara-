import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  Heart,
  LogOut,
  Save,
  Snowflake,
  User,
} from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { formatCurrency, formatDate } from '../utils/calculations.js';
import { validatePhone } from '../utils/validation.js';

export default function Profile() {
  const {
    currentUser,
    isAdmin,
    logout,
    updateProfile,
    preferences,
    updatePreferences,
    toggleFavorite,
    notifications,
    markAllNotificationsRead,
  } = useAuth();
  const { cars, requests } = useCars();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');

  const favoriteCars = useMemo(() => {
    const favIds = Array.isArray(preferences?.favorites) ? preferences.favorites : [];
    return cars.filter((c) => favIds.includes(c.id));
  }, [cars, preferences]);

  const userRequests = useMemo(() => {
    if (!currentUser) return [];
    return requests.filter(
      (r) =>
        (r.customerEmail &&
          r.customerEmail.toLowerCase() === currentUser.email.toLowerCase()) ||
        (r.customerName &&
          r.customerName.toLowerCase() === currentUser.name.toLowerCase())
    );
  }, [requests, currentUser]);

  const userNotifications = useMemo(
    () => notifications.filter((n) => n.target === 'all' || isAdmin),
    [notifications, isAdmin]
  );

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      showToast("Ism kamida 2 ta belgidan iborat bo'lishi kerak.", 'error');
      return;
    }
    const phoneErr = validatePhone(phone);
    if (phoneErr) {
      showToast(phoneErr, 'error');
      return;
    }
    updateProfile({ name, phone });
    showToast("Profil ma'lumotlari saqlandi!", 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('Tizimdan chiqildi.', 'info');
    navigate('/');
  };

  const snowfallOn = preferences?.snowfallEnabled !== false;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-zinc-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">
                {currentUser?.name}
              </h1>
              <p className="text-sm text-zinc-400">{currentUser?.email}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAdmin && (
              <Link
                to="/admin"
                className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-xs font-semibold hover:bg-blue-500 transition-colors"
              >
                Admin Panelga o'tish
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-zinc-700 bg-zinc-900 text-xs font-semibold text-rose-400 hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Chiqish</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleSaveProfile}
              className="bg-white rounded-3xl border border-zinc-200 p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-zinc-950">
                Shaxsiy ma'lumotlar
              </h2>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Ism
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Telefon raqam
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-mono-num text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Saqlash</span>
              </button>
            </form>

            <div className="bg-white rounded-3xl border border-zinc-200 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Snowflake className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-bold text-zinc-950">
                    Qishki qor animatsiyasi
                  </p>
                  <p className="text-xs text-zinc-500">
                    Sahifalardagi qor effekti
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  updatePreferences({ snowfallEnabled: !snowfallOn })
                }
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                  snowfallOn
                    ? 'bg-blue-600 text-white'
                    : 'bg-zinc-100 text-zinc-700'
                }`}
              >
                {snowfallOn ? 'Yoqilgan' : "O'chirilgan"}
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-zinc-200 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-zinc-950 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-blue-600" />
                  <span>Bildirishnomalar</span>
                </h2>
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>O'qilgan</span>
                </button>
              </div>
              {userNotifications.length === 0 ? (
                <p className="text-sm text-zinc-500">Xabarlar yo'q.</p>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto">
                  {userNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3.5 rounded-2xl border text-xs ${
                        n.read
                          ? 'border-zinc-100 bg-zinc-50 text-zinc-600'
                          : 'border-blue-200 bg-blue-50/50 text-zinc-900'
                      }`}
                    >
                      <p className="font-bold">{n.title}</p>
                      <p className="mt-0.5 text-zinc-600">{n.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-zinc-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-950 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                <span>Sevimli avtomobillar ({favoriteCars.length})</span>
              </h2>
              {favoriteCars.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  Hali sevimlilar tanlanmagan.{' '}
                  <Link to="/" className="text-blue-600 font-semibold underline">
                    Katalogni ko'rish
                  </Link>
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {favoriteCars.map((car) => (
                    <div
                      key={car.id}
                      className="p-3 rounded-2xl border border-zinc-200 flex items-center gap-3"
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-14 rounded-xl object-cover bg-zinc-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-zinc-950 truncate">
                          {car.name}
                        </p>
                        <p className="text-xs font-mono-num text-zinc-500">
                          {formatCurrency(car.dailyPrice)} / kun
                        </p>
                        <div className="mt-1.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(car, 1);
                              showToast(`${car.name} savatga qo'shildi!`, 'success');
                            }}
                            className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                          >
                            Savatga
                          </button>
                          <span className="text-zinc-300">·</span>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(car.id)}
                            className="text-xs text-rose-600 hover:underline cursor-pointer"
                          >
                            O'chirish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-3xl border border-zinc-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-950">
                Mening arizalarim va buyurtmalarim ({userRequests.length})
              </h2>
              {userRequests.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  Sizda hali buyurtmalar yoki avtomobil takliflari yo'q.
                </p>
              ) : (
                <div className="space-y-3">
                  {userRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="font-mono-num font-bold text-zinc-900">
                            {req.id}
                          </span>
                          <span>·</span>
                          <span>
                            {req.type === 'rental'
                              ? 'Ijara buyurtmasi'
                              : 'Avtomobil taklifi'}
                          </span>
                          <span>·</span>
                          <span>{formatDate(req.createdAt)}</span>
                        </div>
                        <p className="mt-1 font-display text-sm font-bold text-zinc-950">
                          {req.carName}
                        </p>
                        <p className="text-xs text-zinc-600 mt-0.5">
                          {req.description}
                        </p>
                      </div>

                      <div className="text-left sm:text-right shrink-0">
                        <p className="font-mono-num text-sm font-bold text-zinc-950">
                          {formatCurrency(req.totalAmount || req.dailyPrice)}
                        </p>
                        <p
                          className={`mt-1 text-xs font-bold ${
                            req.status === 'Approved'
                              ? 'text-emerald-700'
                              : req.status === 'Rejected'
                                ? 'text-rose-700'
                                : 'text-amber-700'
                          }`}
                        >
                          {req.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
