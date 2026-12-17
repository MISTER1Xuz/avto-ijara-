import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { calculateTotalPrice, formatCurrency } from '../utils/calculations.js';
import { validatePhone } from '../utils/validation.js';
import { useToast } from './Toast.jsx';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateItemDays,
    removeFromCart,
    clearCart,
    cartTotal,
  } = useCart();
  const { currentUser, addNotification } = useAuth();
  const { createRentalOrder } = useCars();
  const { showToast } = useToast();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isCartOpen && currentUser) {
      setCustomerName((prev) => prev || currentUser.name || '');
      setPhone((prev) => prev || currentUser.phone || '');
    }
    if (isCartOpen) {
      setError('');
    }
  }, [isCartOpen, currentUser]);

  if (!isCartOpen) return null;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      setError("Savat bo'sh. Avtomobil tanlang.");
      return;
    }

    const nameToUse = (customerName || currentUser?.name || 'Mehmon mijoz').trim();
    if (nameToUse.length < 2) {
      setError('Ismingizni kiriting.');
      return;
    }

    const phoneError = validatePhone(phone);
    if (phoneError) {
      setError(phoneError);
      return;
    }

    const order = createRentalOrder({
      customerName: nameToUse,
      customerEmail: currentUser?.email || '',
      phone,
      items: cartItems,
      totalAmount: cartTotal,
    });

    addNotification({
      title: `Yangi buyurtma ${order.id}`,
      message: `${nameToUse} ${cartItems.length} ta avtomobil uchun ariza yubordi.`,
      target: 'admin',
    });

    clearCart();
    setIsCartOpen(false);
    setError('');
    showToast(
      `Buyurtma (${order.id}) muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.`,
      'success'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ijara savati"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-in w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-sky-600" />
            <h2 className="font-display text-lg font-bold text-slate-900">
              Ijara savati
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Savatni yopish"
            className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                Savatingiz hozircha bo'sh
              </h3>
              <p className="mt-1 text-sm text-slate-500 max-w-xs">
                Katalogdan o'zingizga yoqqan avtomobilni tanlab, ijara kunlarini
                belgilang.
              </p>
            </div>
          ) : (
            cartItems.map(({ car, days }) => {
              const itemTotal = calculateTotalPrice(car.dailyPrice, days);
              return (
                <div
                  key={car.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex gap-3.5"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-lg object-cover bg-slate-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-sm font-semibold text-slate-900 truncate">
                        {car.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(car.id)}
                        aria-label={`${car.name} ni o'chirish`}
                        className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 font-mono-num mt-0.5">
                      {formatCurrency(car.dailyPrice)} / kun
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-slate-200 rounded-md bg-white">
                        <button
                          type="button"
                          onClick={() => updateItemDays(car.id, days - 1)}
                          disabled={days <= 1}
                          className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold font-mono-num text-slate-900">
                          {days} kun
                        </span>
                        <button
                          type="button"
                          onClick={() => updateItemDays(car.id, days + 1)}
                          className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono-num text-sm font-bold text-slate-950">
                        {formatCurrency(itemTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Checkout Form */}
        {cartItems.length > 0 && (
          <form
            onSubmit={handleCheckout}
            className="p-6 border-t border-slate-200 bg-slate-50 space-y-4"
          >
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="cart-customer-name"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Mijoz ismi
                </label>
                <input
                  id="cart-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ism familiyangiz"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div>
                <label
                  htmlFor="cart-phone"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Telefon raqami
                </label>
                <input
                  id="cart-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 font-mono-num focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-sm font-medium text-slate-700">
                Umumiy summa:
              </span>
              <span className="font-mono-num text-xl font-bold text-slate-950">
                {formatCurrency(cartTotal)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
            >
              Buyurtmani rasmiylashtirish
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
