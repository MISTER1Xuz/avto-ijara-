import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  Clock,
  Download,
  Heart,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Snowflake,
} from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import CarCard from '../components/CarCard.jsx';
import CarModal from '../components/CarModal.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { CAR_CATEGORIES } from '../data/cars.js';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage.js';
import { validatePhone } from '../utils/validation.js';

export default function Home() {
  const { cars } = useCars();
  const { addToCart } = useCart();
  const { preferences, toggleFavorite, updatePreferences, addNotification } = useAuth();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [selectedYear, setSelectedYear] = useState('Barchasi');
  const [sortOrder, setSortOrder] = useState('default');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [contactError, setContactError] = useState('');

  const favorites = useMemo(
    () => (Array.isArray(preferences?.favorites) ? preferences.favorites : []),
    [preferences]
  );

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(cars.map((c) => Number(c.year)))).filter(Boolean);
    return [...years].sort((a, b) => b - a);
  }, [cars]);

  const filteredAndSortedCars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = cars.filter((car) => {
      const matchesSearch =
        !query ||
        car.name.toLowerCase().includes(query) ||
        (car.category && car.category.toLowerCase().includes(query)) ||
        (car.description && car.description.toLowerCase().includes(query));

      const matchesCategory =
        selectedCategory === 'Barchasi' || car.category === selectedCategory;

      const matchesYear =
        selectedYear === 'Barchasi' || Number(car.year) === Number(selectedYear);

      const matchesFav = !onlyFavorites || favorites.includes(car.id);

      return matchesSearch && matchesCategory && matchesYear && matchesFav;
    });

    if (sortOrder === 'asc') {
      return [...filtered].sort((a, b) => Number(a.dailyPrice) - Number(b.dailyPrice));
    }
    if (sortOrder === 'desc') {
      return [...filtered].sort((a, b) => Number(b.dailyPrice) - Number(a.dailyPrice));
    }
    return filtered;
  }, [cars, searchQuery, selectedCategory, selectedYear, sortOrder, onlyFavorites, favorites]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Barchasi');
    setSelectedYear('Barchasi');
    setSortOrder('default');
    setOnlyFavorites(false);
  };

  const handleAddToCart = (car, days = 1) => {
    addToCart(car, days);
    showToast(`${car.name} (${days} kun) savatga qo'shildi!`, 'success');
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const el = document.getElementById('katalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || contactForm.name.trim().length < 2) {
      setContactError('Ismingizni kiriting.');
      return;
    }
    const phoneErr = validatePhone(contactForm.phone);
    if (phoneErr) {
      setContactError(phoneErr);
      return;
    }
    if (!contactForm.message.trim() || contactForm.message.trim().length < 5) {
      setContactError('Xabar matnini kiriting.');
      return;
    }

    const prevContacts = readStorage(STORAGE_KEYS.CONTACTS, []);
    const newMsg = {
      id: `MSG-${Date.now()}`,
      ...contactForm,
      createdAt: new Date().toISOString(),
    };
    writeStorage(STORAGE_KEYS.CONTACTS, [newMsg, ...prevContacts]);

    addNotification({
      title: 'Yangi aloqa xabari',
      message: `${contactForm.name} murojaat yubordi (${contactForm.phone}).`,
      target: 'admin',
    });

    setContactForm({ name: '', phone: '', message: '' });
    setContactError('');
    showToast("Xabaringiz yuborildi! Operatorlarimiz tez orada bog'lanishadi.", 'success');
  };

  const snowfallOn = preferences?.snowfallEnabled !== false;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-slate-950 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/src/assets/images/hero_winter_luxury_car_1797525790717.jpg"
              alt="Qishki mavsumdagi premium avtomobil"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/72 to-slate-950/30" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
            <div className="max-w-2xl space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium text-amber-300 tracking-wide">
                <Snowflake className="w-4 h-4 text-sky-300 animate-garland" />
                <span>Qishki mavsum · Bayramona maxsus takliflar</span>
              </div>

              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.12] tracking-tight"
              >
                Orzuingizdagi avtomobilni bugunoq ijaraga oling!
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                Qulay narxlar, ishonchli avtomobillar va tezkor xizmat. Barcha
                avtomobillar qishki shinalar va iliq salon bilan tayyorlangan.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#katalog"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-500 transition-colors shadow-lg shadow-sky-900/30 whitespace-nowrap"
                >
                  <span>Avtomobillarni ko'rish</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() =>
                    updatePreferences({ snowfallEnabled: !snowfallOn })
                  }
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Snowflake className="w-4 h-4 text-sky-300" />
                  <span>{snowfallOn ? 'Qor: Yoqilgan' : "Qor: O'chirilgan"}</span>
                </button>

                <a
                  href="/avtoijara-project.zip"
                  download="avtoijara-project.zip"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md text-white text-sm font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>ZIP yuklab olish</span>
                </a>
              </div>

              {/* Integrated Hero Quick Search */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-8 p-2 rounded-2xl winter-glass border border-white/30 shadow-xl flex flex-col sm:flex-row gap-2 max-w-xl"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3">
                  <Search className="w-4 h-4 text-slate-500 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Model yoki kategoriya bo'yicha qidirish (masalan: Malibu, Kia K5)..."
                    className="w-full py-2 text-sm text-slate-900 placeholder:text-slate-500 bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Qidirish
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Catalog & Filter Section */}
        <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-semibold text-sky-700 tracking-wide">
                Avtomobillar katalogi
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Qishki safarlarga tayyor avtopark
              </h2>
            </div>
            <p className="text-sm text-slate-600 tabular-nums">
              Jami ko'rsatilmoqda:{' '}
              <span className="font-semibold text-slate-950">
                {filteredAndSortedCars.length} ta avtomobil
              </span>
            </p>
          </div>

          {/* Filter & Sort Toolbar */}
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Avtomobil nomini yozing..."
                  aria-label="Avtomobil nomi bo'yicha qidirish"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Year Filter */}
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Ishlab chiqarilgan yil"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
              >
                <option value="Barchasi">Barcha yillar</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}-yil
                  </option>
                ))}
              </select>

              {/* Price Sort */}
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                aria-label="Narx bo'yicha saralash"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
              >
                <option value="default">Saralash: Standart</option>
                <option value="asc">Arzon → qimmat</option>
                <option value="desc">Qimmat → arzon</option>
              </select>

              {/* Favorites Filter Button */}
              <button
                type="button"
                onClick={() => setOnlyFavorites((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                  onlyFavorites
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${onlyFavorites ? 'fill-current text-rose-600' : ''}`}
                />
                <span>Sevimlilar ({favorites.length})</span>
              </button>
            </div>

            {/* Category Segmented Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl">
                {['Barchasi', ...CAR_CATEGORIES].map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {(searchQuery ||
                selectedCategory !== 'Barchasi' ||
                selectedYear !== 'Barchasi' ||
                sortOrder !== 'default' ||
                onlyFavorites) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Filtrlarni tozalash</span>
                </button>
              )}
            </div>
          </div>

          {/* Cars Grid / Empty State */}
          {filteredAndSortedCars.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Mos avtomobillar topilmadi
              </h3>
              <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
                Qidiruv so'zi yoki tanlangan filtrlarga mos avtomobil mavjud emas.
                Filtrlarni tozalab qayta urinib ko'ring.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-5 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
              >
                Barcha avtomobillarni ko'rish
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  isFavorite={favorites.includes(car.id)}
                  onToggleFavorite={toggleFavorite}
                  onViewDetails={(c) => setSelectedCar(c)}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* About Us Section */}
        <section
          id="haqimizda"
          className="bg-white border-y border-slate-200 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-semibold text-sky-700 tracking-wide">
                  Biz haqimizda
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-950 leading-tight"
                >
                  Qishki yo'llarda ham ishonchli va qulay harakatlanish hamrohingiz
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  AvtoIjara — bu zamonaviy avtopark, shaffof narxlar va mijozlar
                  xavfsizligini birinchi o'ringa qo'yadigan raqamli avtomobil
                  ijarasi platformasi. Siz nafaqat avtomobil ijaraga olishingiz,
                  balki shaxsiy avtomobilingizni ham hamkorlik asosida ijaraga
                  taklif qilishingiz mumkin.
                </p>
                <div className="pt-2">
                  <Link
                    to="/add"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                  >
                    Avtomobilingizni taklif qiling
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                  <Snowflake className="w-6 h-6 text-sky-600" />
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    Qishki tayyorgarlik
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Barcha {cars.length} ta avtomobil mavsumiy qishki shinalar va
                    isitish tizimi tekshiruvidan o'tgan.
                  </p>
                </div>

                <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                  <Clock className="w-6 h-6 text-sky-600" />
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    15 daqiqada topshirish
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Onlayn savat orqali buyurtma bering va ortiqcha qog'ozbozliksiz
                    kalitni qabul qiling.
                  </p>
                </div>

                <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                  <ShieldCheck className="w-6 h-6 text-sky-600" />
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    To'liq sug'urta
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Har bir avtomobil KASKO va OSAGO sug'urtasi hamda 24/7 texnik
                    yordam bilan himoyalangan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="aloqa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold text-sky-700 tracking-wide">
                Aloqa markazi
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                Savollaringiz bormi? Biz bilan bog'laning
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Uzoq muddatli korporativ ijara, bayram chegirmalari yoki
                hamkorlik bo'yicha murojaat qoldiring.
              </p>

              <div className="space-y-3.5 pt-2 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4.5 h-4.5 text-sky-600 shrink-0" />
                  <span>Toshkent sh., Yunusobod tumani, Amir Temur ko'chasi, 108</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4.5 h-4.5 text-sky-600 shrink-0" />
                  <span className="font-mono-num">+998 71 200 45 67</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4.5 h-4.5 text-sky-600 shrink-0" />
                  <span>info@avtoijara.uz</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Ismingiz
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Masalan: Azizbek"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Telefon raqamingiz
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono-num text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Xabar matni
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) =>
                    setContactForm((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Qaysi avtomobil va necha kunlik ijara sizni qiziqtirmoqda?"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {contactError && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {contactError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Xabarni yuborish</span>
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />

      <CarModal
        car={selectedCar}
        isOpen={Boolean(selectedCar)}
        onClose={() => setSelectedCar(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
