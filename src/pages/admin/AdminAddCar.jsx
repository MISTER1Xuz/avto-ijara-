import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CarFront, ImagePlus, PlusCircle, Upload } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useCars } from '../../context/CarContext.jsx';
import { useToast } from '../../components/Toast.jsx';
import { CAR_CATEGORIES } from '../../data/cars.js';
import { validateCarForm } from '../../utils/validation.js';

export default function AdminAddCar() {
  const { addCar } = useCars();
  const { addNotification } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    image: '',
    name: '',
    year: '2024',
    dailyPrice: '',
    category: 'Sedan',
    status: 'Mavjud',
    transmission: 'Avtomat',
    fuel: 'Benzin',
    description: '',
  });
  const [errors, setErrors] = useState({});

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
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
          setForm((p) => ({ ...p, image: canvas.toDataURL('image/jpeg', 0.8) }));
          setErrors((p) => ({ ...p, image: '' }));
        }
      };
      img.src = ev.target?.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateCarForm(form, false);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast("Barcha majburiy maydonlarni to'ldiring.", 'error');
      return;
    }

    const created = addCar(form, true);
    addNotification({
      title: 'Katalogga yangi avtomobil qo\'shildi',
      message: `${created.name} (${created.year}) endi ijaraga tayyor.`,
      target: 'all',
    });

    showToast(`${created.name} muvaffaqiyatli qo'shildi!`, 'success');
    navigate('/admin/cars');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Yangi avtomobil qo'shish
        </h1>
        <p className="text-sm text-slate-500">
          Admin orqali qo'shilgan avtomobil darhol asosiy katalogda ko'rinadi.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-8 space-y-2.5">
            <label className="block text-xs font-medium text-slate-700">
              Avtomobil rasmi (URL yoki fayl yuklash)
            </label>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
              placeholder="Rasm URL manzili..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-sky-600" />
                <span>Rasm yuklash</span>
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
                    image: '/src/assets/images/car_byd_song_plus_1797525792523.jpg',
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:underline cursor-pointer"
              >
                <ImagePlus className="w-3.5 h-3.5" />
                <span>Namuna rasm</span>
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
                alt="Preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <CarFront className="w-8 h-8 text-slate-400" />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Avtomobil nomi
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Masalan: Li Auto L7"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Ishlab chiqarilgan yili
            </label>
            <input
              type="number"
              value={form.year}
              onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {errors.year && (
              <p className="mt-1 text-xs text-rose-600">{errors.year}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Kunlik narxi (so'm)
            </label>
            <input
              type="number"
              value={form.dailyPrice}
              onChange={(e) =>
                setForm((p) => ({ ...p, dailyPrice: e.target.value }))
              }
              placeholder="1100000"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm font-mono-num focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {errors.dailyPrice && (
              <p className="mt-1 text-xs text-rose-600">{errors.dailyPrice}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Kategoriya
            </label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm((p) => ({ ...p, category: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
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
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Batafsil ma'lumot
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) =>
              setForm((p) => ({ ...p, description: e.target.value }))
            }
            placeholder="Avtomobil xususiyatlari, qishki qulayliklar va texnik holati..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
          )}
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/admin/cars')}
            className="px-4 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            Bekor qilish
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Katalogga qo'shish</span>
          </button>
        </div>
      </form>
    </div>
  );
}
