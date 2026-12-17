import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CarFront, CheckCircle2, ImagePlus, Upload } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { CAR_CATEGORIES } from '../data/cars.js';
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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-2 mb-8">
          <p className="text-xs font-semibold text-sky-700 tracking-wide">
            Hamkorlik dasturi
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
            Avtomobilingizni ijaraga taklif qiling
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Avtomobilingiz ma'lumotlarini yuboring. Administrator tekshirib
            tasdiqlaganidan so'ng u umumiy katalogda ko'rinadi.
          </p>
        </div>

        {submittedRequest && (
          <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 flex items-start gap-3.5">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-emerald-950">
                Ariza ({submittedRequest.id}) muvaffaqiyatli qabul qilindi — Status: Pending
              </p>
              <p className="text-emerald-800">
                "{submittedRequest.carName}" administratsiya ko'rib chiqishiga
                yuborildi. Tasdiqlangandan keyin katalogda paydo bo'ladi.
              </p>
              <div className="pt-2">
                <Link
                  to="/"
                  className="text-xs font-semibold text-emerald-900 underline"
                >
                  Katalogga qaytish
                </Link>
              </div>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs"
        >
          {/* Image URL or Upload */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-slate-900">
              Avtomobil rasmi (URL yoki fayl yuklash)
            </label>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-8 space-y-2.5">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, image: e.target.value }))
                  }
                  placeholder="Rasm havolasi (URL) yoki quyidan fayl yuklang..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer">
                    <Upload className="w-4 h-4 text-sky-600" />
                    <span>Kompyuterdan rasm yuklash</span>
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
                        image: '/src/assets/images/car_chevrolet_malibu_1797525792247.jpg',
                      }))
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Namuna rasm qo'yish</span>
                  </button>
                </div>
                {errors.image && (
                  <p className="text-xs text-rose-600">{errors.image}</p>
                )}
              </div>

              <div className="md:col-span-4 aspect-[4/3] rounded-xl border border-slate-200 bg-slate-100 overflow-hidden flex items-center justify-center">
                {form.image ? (
                  <img
                    src={form.image}
                    alt="Oldindan ko'rish"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4 text-slate-400">
                    <CarFront className="w-8 h-8 mx-auto mb-1" />
                    <span className="text-xs">Rasm ko'rinishi</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="add-car-name"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Avtomobil nomi
              </label>
              <input
                id="add-car-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="Masalan: Chevrolet Equinox"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="add-car-year"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Ishlab chiqarilgan yili
              </label>
              <input
                id="add-car-year"
                type="number"
                min={1995}
                max={2027}
                value={form.year}
                onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono-num text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {errors.year && (
                <p className="mt-1 text-xs text-rose-600">{errors.year}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="add-car-price"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Kunlik narxi (so'm)
              </label>
              <input
                id="add-car-price"
                type="number"
                min={50000}
                step={10000}
                value={form.dailyPrice}
                onChange={(e) =>
                  setForm((p) => ({ ...p, dailyPrice: e.target.value }))
                }
                placeholder="650000"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono-num text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {errors.dailyPrice && (
                <p className="mt-1 text-xs text-rose-600">{errors.dailyPrice}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="add-car-category"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Kategoriya
              </label>
              <select
                id="add-car-category"
                value={form.category}
                onChange={(e) =>
                  setForm((p) => ({ ...p, category: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {CAR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-rose-600">{errors.category}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="add-car-desc"
              className="block text-xs font-medium text-slate-700 mb-1.5"
            >
              Batafsil ma'lumot
            </label>
            <textarea
              id="add-car-desc"
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="Avtomobil holati, qishki shinalar, komplektatsiya va qo'shimcha qulayliklar haqida yozing..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label
                htmlFor="add-car-owner"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Egasi ismi
              </label>
              <input
                id="add-car-owner"
                type="text"
                value={form.ownerName}
                onChange={(e) =>
                  setForm((p) => ({ ...p, ownerName: e.target.value }))
                }
                placeholder="Ism familiya"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {errors.ownerName && (
                <p className="mt-1 text-xs text-rose-600">{errors.ownerName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="add-car-phone"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Telefon raqami
              </label>
              <input
                id="add-car-phone"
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
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Bekor qilish
            </Link>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              Arizani yuborish
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
