import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Edit2, Eye, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { useCars } from '../../context/CarContext.jsx';
import { useToast } from '../../components/Toast.jsx';
import { CAR_CATEGORIES } from '../../data/cars.js';
import { formatCurrency } from '../../utils/calculations.js';
import { validateCarForm } from '../../utils/validation.js';

const EMPTY_FORM = {
  name: '',
  year: '2024',
  dailyPrice: '',
  category: 'Sedan',
  status: 'Mavjud',
  image: '',
  description: '',
};

export default function Cars() {
  const { cars, addCar, updateCar, deleteCar } = useCars();
  const { showToast } = useToast();
  const { adminSearch, compactTables } = useOutletContext() || {};

  const [localSearch, setLocalSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Barchasi');

  const [viewCar, setViewCar] = useState(null);
  const [editingCar, setEditingCar] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const combinedSearch = (localSearch || adminSearch || '').trim().toLowerCase();

  const filteredCars = useMemo(() => {
    return cars.filter((c) => {
      const matchesSearch =
        !combinedSearch ||
        c.name.toLowerCase().includes(combinedSearch) ||
        c.category.toLowerCase().includes(combinedSearch);
      const matchesCat =
        categoryFilter === 'Barchasi' || c.category === categoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [cars, combinedSearch, categoryFilter]);

  const openCreateModal = () => {
    setEditingCar(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setIsCreating(true);
  };

  const openEditModal = (car) => {
    setIsCreating(false);
    setEditingCar(car);
    setForm({
      name: car.name,
      year: String(car.year),
      dailyPrice: String(car.dailyPrice),
      category: car.category,
      status: car.status || 'Mavjud',
      image: car.image,
      description: car.description,
    });
    setErrors({});
  };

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
        }
      };
      img.src = ev.target?.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    const validationErrors = validateCarForm(form, false);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (isCreating) {
      addCar(form, true);
      showToast(`${form.name} katalogga qo'shildi!`, 'success');
      setIsCreating(false);
    } else if (editingCar) {
      updateCar(editingCar.id, form);
      showToast(`${form.name} ma'lumotlari yangilandi!`, 'success');
      setEditingCar(null);
    }
    setErrors({});
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deleteCar(deleteTarget.id);
    showToast(`${deleteTarget.name} o'chirildi.`, 'info');
    setDeleteTarget(null);
  };

  const rowPy = compactTables ? 'py-2' : 'py-3.5';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Avtomobillar boshqaruvi (CRUD)
          </h1>
          <p className="text-sm text-slate-500">
            Jami {cars.length} ta avtomobil. O'zgarishlar darhol katalogga
            chiqadi.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi avtomobil qo'shish</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Avtomobil nomi bo'yicha izlash..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="Barchasi">Barcha kategoriyalar</option>
          {CAR_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {filteredCars.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-display text-base font-semibold text-slate-900">
              Avtomobillar topilmadi
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Qidiruv so'zini o'zgartiring yoki yangi avtomobil qo'shing.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Image</th>
                  <th className="py-3 px-4">Car Name</th>
                  <th className="py-3 px-4">Year</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredCars.map((car) => (
                  <tr key={car.id} className="hover:bg-slate-50/70">
                    <td className={`${rowPy} px-4`}>
                      <img
                        src={car.image}
                        alt={car.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-11 rounded-lg object-cover bg-slate-100 border border-slate-200"
                      />
                    </td>
                    <td className={`${rowPy} px-4 font-semibold text-slate-900`}>
                      {car.name}
                    </td>
                    <td className={`${rowPy} px-4 font-mono-num text-slate-600`}>
                      {car.year}
                    </td>
                    <td className={`${rowPy} px-4 font-mono-num font-semibold text-slate-900`}>
                      {formatCurrency(car.dailyPrice)}
                    </td>
                    <td className={`${rowPy} px-4 text-slate-600`}>
                      {car.category}
                    </td>
                    <td className={`${rowPy} px-4`}>
                      <span
                        className={`text-xs font-semibold ${
                          car.status === 'Band'
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {car.status || 'Mavjud'}
                      </span>
                    </td>
                    <td className={`${rowPy} px-4`}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewCar(car)}
                          title="Ko'rish"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-sky-700 hover:bg-sky-50 transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditModal(car)}
                          title="Tahrirlash"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-amber-700 hover:bg-amber-50 transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(car)}
                          title="O'chirish"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Car Modal */}
      {viewCar && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setViewCar(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in bg-white rounded-2xl border border-slate-200 max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <img
              src={viewCar.image}
              alt={viewCar.name}
              referrerPolicy="no-referrer"
              className="w-full h-56 object-cover bg-slate-100"
            />
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    {viewCar.category} · {viewCar.year}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {viewCar.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setViewCar(null)}
                  className="p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="font-mono-num text-lg font-bold text-sky-700">
                {formatCurrency(viewCar.dailyPrice)} / kun
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {viewCar.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {(isCreating || editingCar) && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
        >
          <form
            onSubmit={handleSaveForm}
            className="animate-modal-in bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-lg font-bold text-slate-950">
                {isCreating
                  ? "Yangi avtomobil qo'shish"
                  : `${editingCar.name} ni tahrirlash`}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingCar(null);
                }}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Avtomobil nomi
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Yili
                </label>
                <input
                  type="number"
                  value={form.year}
                  onChange={(e) => setForm((p) => ({ ...p, year: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono-num"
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
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono-num"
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
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
                >
                  {CAR_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Holat (Status)
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm((p) => ({ ...p, status: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
              >
                <option value="Mavjud">Mavjud</option>
                <option value="Band">Band</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Rasm (URL yoki fayl)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, image: e.target.value }))
                  }
                  placeholder="/src/assets/images/..."
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold cursor-pointer hover:bg-slate-100">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Yuklash</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {errors.image && (
                <p className="mt-1 text-xs text-rose-600">{errors.image}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Batafsil ma'lumot
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((p) => ({ ...p, description: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setEditingCar(null);
                }}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 cursor-pointer"
              >
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
        >
          <div className="animate-modal-in bg-white rounded-2xl border border-slate-200 p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="font-display text-base font-bold text-slate-950">
              Avtomobilni o'chirish
            </h3>
            <p className="text-sm text-slate-600">
              Haqiqatan ham <span className="font-semibold">{deleteTarget.name}</span>{' '}
              avtomobilini katalogdan o'chirmoqchimisiz?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
              >
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
