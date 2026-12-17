import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  Check,
  ExternalLink,
  LogOut,
  Menu,
  RotateCcw,
  Search,
  Settings,
  Snowflake,
  User,
  X,
} from 'lucide-react';
import Sidebar from './Sidebar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useToast } from './Toast.jsx';
import { formatDate } from '../utils/calculations.js';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminSearch, setAdminSearch] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const {
    currentUser,
    logout,
    notifications,
    markAllNotificationsRead,
    preferences,
    updatePreferences,
    resetDemo,
  } = useAuth();
  const { reloadCarsFromStorage } = useCars();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const snowfallOn = preferences?.snowfallEnabled !== false;
  const compactTables = Boolean(preferences?.compactAdminTables);

  const handleLogout = () => {
    logout();
    showToast('Tizimdan chiqildi.', 'info');
    navigate('/auth');
  };

  const handleResetDemo = () => {
    resetDemo();
    reloadCarsFromStorage();
    setConfirmResetOpen(false);
    setSettingsOpen(false);
    showToast("Barcha demo ma'lumotlar boshlang'ich holatga qaytarildi!", 'success');
  };

  return (
    <div className="min-h-screen flex gentelella-canvas text-slate-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar (Gentelella Style) */}
        <header className="gentelella-topbar h-16 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Yon panelni ochish"
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder="Admin bo'ylab qidirish..."
                aria-label="Admin qidiruvi"
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Saytga o'tish</span>
            </Link>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((p) => !p)}
                aria-label="Bildirishnomalar"
                className="relative w-9 h-9 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      Bildirishnomalar ({unreadCount})
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs text-sky-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      <span>O'qilgan</span>
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-slate-500 text-center">
                        Xabarlar mavjud emas.
                      </p>
                    ) : (
                      notifications.slice(0, 8).map((n) => (
                        <div
                          key={n.id}
                          className={`p-3.5 text-xs ${
                            n.read ? 'bg-white' : 'bg-sky-50/50'
                          }`}
                        >
                          <p className="font-semibold text-slate-900">{n.title}</p>
                          <p className="mt-0.5 text-slate-600">{n.message}</p>
                          <p className="mt-1 text-[11px] text-slate-400">
                            {formatDate(n.createdAt)}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Settings Button */}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="Sozlamalar"
              className="w-9 h-9 rounded-lg border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Profile Link */}
            <Link
              to="/profile"
              className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <User className="w-3.5 h-3.5 text-slate-600" />
              <span>{currentUser?.name || 'Allsher'}</span>
            </Link>

            {/* Logout */}
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Tizimdan chiqish"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet context={{ adminSearch, compactTables }} />
        </main>
      </div>

      {/* Settings Modal */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60"
          onClick={() => setSettingsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Admin Sozlamalari
              </h3>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Snowflake className="w-4 h-4 text-sky-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Qishki qor effekti
                    </p>
                    <p className="text-xs text-slate-500">
                      Platformada yengil qor yog'ish animatsiyasi
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updatePreferences({ snowfallEnabled: !snowfallOn })
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    snowfallOn
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {snowfallOn ? 'Yoqilgan' : "O'chirilgan"}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Ixcham jadval rejimi
                  </p>
                  <p className="text-xs text-slate-500">
                    Jadval qatorlari balandligini qisqartirish
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updatePreferences({ compactAdminTables: !compactTables })
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    compactTables
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {compactTables ? 'Yoqilgan' : "O'chirilgan"}
                </button>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Demo ma'lumotlarni tiklash</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Reset Modal */}
      {confirmResetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/70"
        >
          <div className="bg-white rounded-2xl border border-slate-200 p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h4 className="font-display text-base font-bold text-slate-950">
              Demo ma'lumotlarni tiklaysizmi?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Barcha qo'shilgan avtomobillar va arizalar boshlang'ich demo
              holatiga qaytariladi.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={handleResetDemo}
                className="px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
              >
                Tiklash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
