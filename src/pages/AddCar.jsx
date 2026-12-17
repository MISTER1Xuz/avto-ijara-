import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CarFront, CheckCircle2, ImagePlus, Upload } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { CAR_CATEGORIES } from '../data/cars.js';
import { formatCurrency } from '../utils/calculations.js';
import { validateCarForm } from '../utils/validation.js';

export default function AddCar() {
  const { currentUser, addNotification } = useAuth();
  const { submitCarProposal } = useCars();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    image: '',
    name: '',
    year: '2024',
    dailyPrice: '',
    category: 'Sedan',
    description: '',
    ownerName: currentUser?.name || '',
    phone: currentUser?.phone || '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((p) => ({ ...p, image: 'Faqat rasm faylini yuklang.' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 800;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          setForm((p) => ({ ...p, image: dataUrl }));
          setErrors((p) => ({ ...p, image: '' }));
        }
      };
      img.src = event.target?.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateCarForm(form, true);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast("Iltimos, barcha majburiy maydonlarni to'g'ri to'ldiring.", 'error');
      return;
    }

    setErrors({});
    const created = submitCarProposal({
      ...form,
      ownerEmail: currentUser?.email || '',
    });

    addNotification({
      title: `Yangi avtomobil taklifi (${created.id})`,
      message: `${form.ownerName} "${form.name}" avtomobilini ijaraga taklif qildi.`,
      target: 'admin',
    });

    setSubmittedRequest(created);
    setForm({
      image: '',
      name: '',
      year: '2024',
      dailyPrice: '',
      category: 'Sedan',
      description: '',
      ownerName: currentUser?.name || '',
      phone: currentUser?.phone || '',
    });
    showToast("Arizangiz yuborildi! Admin tasdiqlashidan so'ng katalogga qo'shiladi.", 'success');
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-bold text-blue-600 tracking-wide">
            Hamkorlik dasturi
          </p>
          <h1 className="font-display text-3xl font-extrabold text-zinc-950">
            Avtomobilingizni ijaraga taklif qiling
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl">
            Ma'lumotlarni to'ldiring va chap tarafda katalog kartangiz qanday
            ko'rinishini real vaqtda kuzating. Admin tasdiqlaganidan so'ng
            katalogda paydo bo'ladi.
          </p>
        </div>

        {submittedRequest && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-3.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-emerald-950">
                Ariza ({submittedRequest.id}) qabul qilindi — Status: Pending
              </p>
              <p className="text-emerald-800">
                "{submittedRequest.carName}" admin tasdiqlashiga yuborildi.
              </p>
              <Link
                to="/"
                className="inline-block pt-1 text-xs font-bold text-emerald-900 underline"
              >
                Katalogga qaytish
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Live Card Preview */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
            <p className="text-xs font-bold text-zinc-500">
              Katalogdagi ko'rinishi (Live Preview)
            </p>
            <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm">
              <div className="aspect-[4/3] bg-zinc-100 flex items-center justify-center overflow-hidden">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Oldindan ko'rish"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-6 text-zinc-400">
                    <CarFront className="w-10 h-10 mx-auto mb-2" />
                    <p className="text-xs font-medium">Avtomobil rasmi</p>
                  </div>
                )}
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs font-semibold text-blue-600">
                  {form.category} / {form.year || '2024'}
                </p>
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {form.name || 'Avtomobil modeli'}
                </h3>
                <p className="text-xs text-zinc-600 line-clamp-2">
                  {form.description ||
                    "Avtomobil haqida qisqacha ma'lumot bu yerda ko'rinadi..."}
                </p>
                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between">
                  <span className="font-mono-num text-base font-bold text-zinc-950">
                    {form.dailyPrice
                      ? formatCurrency(form.dailyPrice)
                      : "0 so'm"}
                    <span className="text-xs font-normal text-zinc-500">
                      {' '}
                      / kun
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-amber-700">
                    Pending
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-white rounded-3xl border border-zinc-200 p-6 sm:p-8 space-y-5 shadow-xs"
          >
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-zinc-800">
                Avtomobil rasmi (URL yoki fayl yuklash)
              </label>
              <input
                type="text"
                value={form.image}
                onChange={(e) =>
                  setForm((p) => ({ ...p, image: e.target.value }))
                }
                placeholder="Rasm URL manzili..."
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-blue-600" />
                  <span>Fayldan yuklash</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      image:
                        '/src/assets/images/car_chevrolet_malibu_1797525792247.jpg',
                    }))
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Namuna rasm qo'yish</span>
                </button>
              </div>
              {errors.image && (
                <p className="text-xs text-rose-600">{errors.image}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Avtomobil nomi
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Masalan: Chevrolet Equinox"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Ishlab chiqarilgan yili
                </label>
                <input
                  type="number"
                  min={1995}
                  max={2027}
                  value={form.year}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, year: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.year && (
                  <p className="mt-1 text-xs text-rose-600">{errors.year}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Kunlik narxi (so'm)
                </label>
                <input
                  type="number"
                  min={50000}
                  step={10000}
                  value={form.dailyPrice}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, dailyPrice: e.target.value }))
                  }
                  placeholder="650000"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.dailyPrice && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.dailyPrice}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Kategoriya
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, category: e.target.value }))
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {CAR_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                Batafsil ma'lumot
              </label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                placeholder="Avtomobil holati, qishki shinalar va qulayliklar..."
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-100">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Egasi ismi
                </label>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, ownerName: e.target.value }))
                  }
                  placeholder="Ism familiya"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.ownerName && (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.ownerName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Telefon raqami
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                )}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <Link
                to="/"
                className="px-5 py-2.5 rounded-full border border-zinc-200 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
              >
                Bekor qilish
              </Link>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Arizani yuborish
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
