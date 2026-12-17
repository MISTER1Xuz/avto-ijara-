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
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-xs"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-in w-full max-w-md bg-white h-full shadow-2xl border-l border-zinc-200 flex flex-col"
      >
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-blue-600" />
            <h2 className="font-display text-lg font-bold text-zinc-950">
              Ijara savati
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Savatni yopish"
            className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-400 mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="font-display text-base font-bold text-zinc-900">
                Savatingiz bo'sh
              </h3>
              <p className="mt-1 text-sm text-zinc-500 max-w-xs">
                Katalogdan avtomobil tanlab ijara kunlarini belgilang.
              </p>
            </div>
          ) : (
            cartItems.map(({ car, days }) => {
              const itemTotal = calculateTotalPrice(car.dailyPrice, days);
              return (
                <div
                  key={car.id}
                  className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/70 flex gap-3.5"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-xl object-cover bg-zinc-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-zinc-950 truncate">
                        {car.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(car.id)}
                        aria-label={`${car.name} ni o'chirish`}
                        className="text-zinc-400 hover:text-rose-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-zinc-500 font-mono-num mt-0.5">
                      {formatCurrency(car.dailyPrice)} / kun
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-zinc-200 rounded-full bg-white">
                        <button
                          type="button"
                          onClick={() => updateItemDays(car.id, days - 1)}
                          disabled={days <= 1}
                          className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 rounded-l-full disabled:opacity-40 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold font-mono-num text-zinc-900">
                          {days} kun
                        </span>
                        <button
                          type="button"
                          onClick={() => updateItemDays(car.id, days + 1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 rounded-r-full cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono-num text-sm font-bold text-zinc-950">
                        {formatCurrency(itemTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <form
            onSubmit={handleCheckout}
            className="p-6 border-t border-zinc-200 bg-zinc-50 space-y-4"
          >
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="cart-customer-name"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Mijoz ismi
                </label>
                <input
                  id="cart-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ism familiyangiz"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="cart-phone"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Telefon raqami
                </label>
                <input
                  id="cart-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 bg-white text-sm font-mono-num text-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-zinc-200">
              <span className="text-sm font-medium text-zinc-700">
                Umumiy summa:
              </span>
              <span className="font-mono-num text-xl font-bold text-zinc-950">
                {formatCurrency(cartTotal)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Buyurtmani rasmiylashtirish
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
