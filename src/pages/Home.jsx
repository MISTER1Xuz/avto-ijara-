import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  Download,
  Heart,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Send,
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
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCar, setSelectedCar] = useState(null);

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
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Navbar />

      <main className="flex-1">
        {/* Asymmetric Split Editorial Hero on Crisp Porcelain Grid */}
        <section className="winter-grid-pattern border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 tracking-wide">
                  <Snowflake className="w-4 h-4" />
                  <span>Qishki kolleksiya 2026 · Bayramona tariflar</span>
                </div>

                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-zinc-950 leading-[1.08] tracking-tight"
                >
                  Orzuingizdagi avtomobilni bugunoq ijaraga oling!
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                  Qulay narxlar, ishonchli avtomobillar va tezkor xizmat. Barcha
                  modellar qishki shinalar va iliq salon bilan topshiriladi.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#katalog"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zinc-950 text-white text-sm font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap"
                  >
                    <span>Avtomobillarni ko'rish</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      updatePreferences({ snowfallEnabled: !snowfallOn })
                    }
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-800 text-sm font-medium hover:border-zinc-900 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Snowflake className="w-4 h-4 text-blue-600" />
                    <span>{snowfallOn ? 'Qor: Yoqilgan' : "Qor: O'chirilgan"}</span>
                  </button>

                  <a
                    href="/avtoijara-project.zip"
                    download="avtoijara-project.zip"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full border border-zinc-300 bg-white text-zinc-800 text-sm font-medium hover:border-blue-600 hover:text-blue-600 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>ZIP</span>
                  </a>
                </div>

                {/* Quick Search Bar */}
                <form
                  onSubmit={handleHeroSearch}
                  className="pt-2 flex flex-col sm:flex-row gap-2 max-w-lg"
                >
                  <div className="flex-1 relative">
                    <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Modelni yozing (Malibu, Kia K5, BYD)..."
                      className="w-full pl-11 pr-4 py-3 rounded-full border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Qidirish
                  </button>
                </form>
              </div>

              {/* Right Framed Winter Showcase */}
              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-zinc-200 shadow-2xl shadow-zinc-200/80 aspect-[16/11] bg-zinc-950">
                  <img
                    src="/src/assets/images/hero_winter_luxury_car_1797525790717.jpg"
                    alt="Qishki premium avtopark"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="text-xs font-medium text-blue-300">
                        Qishki flagman taklif
                      </p>
                      <p className="font-display text-lg font-bold">
                        Mercedes-Benz E-Class 4MATIC
                      </p>
                    </div>
                    <a
                      href="#katalog"
                      className="px-4 py-2 rounded-full bg-white text-zinc-950 text-xs font-bold hover:bg-blue-50 transition-colors whitespace-nowrap"
                    >
                      Katalogga o'tish
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Assurance Strip */}
            <div className="mt-14 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
              <div>
                <p className="font-mono-num text-2xl font-bold text-zinc-950">
                  {cars.length} ta
                </p>
                <p className="text-zinc-500 mt-0.5">Tayyor avtomobillar</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-zinc-950">
                  100%
                </p>
                <p className="text-zinc-500 mt-0.5">Qishki shinalar nazorati</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-zinc-950">
                  15 daqiqa
                </p>
                <p className="text-zinc-500 mt-0.5">Tezkor rasmiylashtirish</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-zinc-950">
                  24 / 7
                </p>
                <p className="text-zinc-500 mt-0.5">Yo'lda texnik qo'llab-quvvatlash</p>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Section with Left Sidebar Filters */}
        <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
            <div>
              <p className="text-xs font-semibold text-blue-600 tracking-wide">
                Avtopark katalogi
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-zinc-950">
                Barcha avtomobillar
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-500 tabular-nums">
                Natija:{' '}
                <strong className="text-zinc-950">
                  {filteredAndSortedCars.length} ta
                </strong>
              </span>
              <div className="inline-flex p-1 rounded-full border border-zinc-200 bg-zinc-50">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Katak ko'rinishi"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="Ro'yxat ko'rinishi"
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-zinc-950 text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sticky Filter Rail */}
            <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-zinc-50 rounded-2xl border border-zinc-200 p-5 space-y-6">
              <div>
                <label className="block text-xs font-bold text-zinc-900 mb-2">
                  Qidiruv
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Avtomobil nomi..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-zinc-900 mb-2.5">
                  Kategoriya
                </p>
                <div className="space-y-1">
                  {['Barchasi', ...CAR_CATEGORIES].map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-zinc-950 text-white'
                            : 'text-zinc-600 hover:bg-zinc-200/70 hover:text-zinc-950'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="filter-year"
                  className="block text-xs font-bold text-zinc-900 mb-2"
                >
                  Ishlab chiqarilgan yili
                </label>
                <select
                  id="filter-year"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="Barchasi">Barcha yillar</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}-yil
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="filter-sort"
                  className="block text-xs font-bold text-zinc-900 mb-2"
                >
                  Narx bo'yicha saralash
                </label>
                <select
                  id="filter-sort"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="default">Standart tartib</option>
                  <option value="asc">Arzon → qimmat</option>
                  <option value="desc">Qimmat → arzon</option>
                </select>
              </div>

              <div className="pt-2 border-t border-zinc-200 space-y-2">
                <button
                  type="button"
                  onClick={() => setOnlyFavorites((p) => !p)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                    onlyFavorites
                      ? 'border-rose-300 bg-rose-50 text-rose-700'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-900'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${onlyFavorites ? 'fill-current text-rose-600' : ''}`}
                  />
                  <span>Sevimlilar ({favorites.length})</span>
                </button>

                {(searchQuery ||
                  selectedCategory !== 'Barchasi' ||
                  selectedYear !== 'Barchasi' ||
                  sortOrder !== 'default' ||
                  onlyFavorites) && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Filtrlarni tozalash</span>
                  </button>
                )}
              </div>
            </aside>

            {/* Right Cars Showcase */}
            <div className="lg:col-span-9">
              {filteredAndSortedCars.length === 0 ? (
                <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-12 text-center">
                  <h3 className="font-display text-lg font-bold text-zinc-950">
                    Mos avtomobillar topilmadi
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600">
                    Qidiruv yoki tanlangan filtrlarni tozalab qayta urinib ko'ring.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-5 px-5 py-2.5 rounded-full bg-zinc-950 text-white text-sm font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
                  >
                    Barchasini ko'rsatish
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === 'list'
                      ? 'space-y-5'
                      : 'grid grid-cols-1 md:grid-cols-2 gap-6'
                  }
                >
                  {filteredAndSortedCars.map((car) => (
                    <CarCard
                      key={car.id}
                      car={car}
                      layout={viewMode}
                      isFavorite={favorites.includes(car.id)}
                      onToggleFavorite={toggleFavorite}
                      onViewDetails={(c) => setSelectedCar(c)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Dark Midnight About Section */}
        <section id="haqimizda" className="bg-zinc-950 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-800">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-blue-400 tracking-wide">
                  Biz haqimizda
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-bold leading-tight"
                >
                  Qishki yo'llar uchun ishonchli va qulay harakatlanish standarti
                </h2>
              </div>
              <Link
                to="/add"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 transition-colors whitespace-nowrap self-start lg:self-auto"
              >
                Avtomobil taklif qilish
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <span className="font-mono-num text-xs font-semibold text-blue-400">
                  01. Qishki xavfsizlik
                </span>
                <h3 className="font-display text-xl font-bold">
                  Mavsumiy texnik nazorat
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Avtoparkdagi barcha {cars.length} ta avtomobil qishki shinalar,
                  antifriz va isitish tizimi tekshiruvidan muntazam o'tkaziladi.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <span className="font-mono-num text-xs font-semibold text-blue-400">
                  02. Shaffof tariflar
                </span>
                <h3 className="font-display text-xl font-bold">
                  Yashirin to'lovlarsiz
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Kunlar sonini tanlaganingizda yakuniy summa oldindan aniq
                  hisoblanadi va buyurtma darhol rasmiylashtiriladi.
                </p>
              </div>

              <div className="p-7 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <span className="font-mono-num text-xs font-semibold text-blue-400">
                  03. Hamkorlik imkoniyati
                </span>
                <h3 className="font-display text-xl font-bold">
                  Avtomobilingiz daromad keltirsin
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Shaxsiy avtomobilingizni platformaga taklif qiling — admin
                  tasdiqlashi bilan katalogga qo'shiladi.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="aloqa" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="rounded-3xl border border-zinc-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <div className="lg:col-span-5 bg-zinc-900 text-white p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-blue-400 tracking-wide">
                  Aloqa markazi
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  Biz bilan bog'laning
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Uzoq muddatli ijara yoki hamkorlik bo'yicha savollaringizni
                  qoldiring.
                </p>
              </div>

              <div className="space-y-4 text-sm text-zinc-300">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Toshkent sh., Amir Temur ko'chasi, 108</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="font-mono-num">+998 71 200 45 67</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>info@avtoijara.uz</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-7 bg-white p-8 sm:p-10 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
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
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-zinc-700 mb-1.5"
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
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-mono-num text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-zinc-700 mb-1.5"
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
                  placeholder="Qaysi avtomobil sizni qiziqtirmoqda?"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {contactError && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5">
                  {contactError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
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
