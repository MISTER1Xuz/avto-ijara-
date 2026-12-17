import { NavLink, useNavigate } from 'react-router-dom';
import {
  Car,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCars } from '../context/CarContext.jsx';
import { useToast } from './Toast.jsx';

export default function Sidebar({ isOpen, onClose }) {
  const { currentUser, logout } = useAuth();
  const { requests } = useCars();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const pendingCount = requests.filter((r) => r.status === 'Pending').length;

  const handleLogout = () => {
    logout();
    showToast('Admin sessiyasi yakunlandi.', 'info');
    navigate('/auth');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'gentelella-sidebar-link-active'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
        />
      )}

      <aside
        className={`gentelella-sidebar fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 flex flex-col justify-between transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand */}
          <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
            <NavLink
              to="/admin"
              onClick={onClose}
              className="flex items-center gap-2.5 text-white font-display font-bold text-lg tracking-tight"
            >
              <ShieldCheck className="w-5 h-5 text-sky-400" />
              <span>AvtoIjara Admin</span>
            </NavLink>
            <button
              type="button"
              onClick={onClose}
              aria-label="Menyuni yopish"
              className="lg:hidden text-slate-300 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Admin Profile Brief */}
          <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-600/30 border border-sky-400/40 text-sky-200 flex items-center justify-center font-display font-bold text-sm">
              {(currentUser?.name || 'A').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-400">Xush kelibsiz,</p>
              <p className="text-sm font-semibold text-white truncate">
                {currentUser?.name || 'Allsher'} / Admin
              </p>
            </div>
          </div>

          {/* Navigation Groups */}
          <nav className="p-3 space-y-6">
            <div className="space-y-1">
              <p className="px-4 pb-1 text-[11px] font-semibold text-slate-400 tracking-wider">
                Asosiy
              </p>
              <NavLink to="/admin" end onClick={onClose} className={navLinkClass}>
                <span className="flex items-center gap-3">
                  <LayoutDashboard className="w-4 h-4 text-sky-400" />
                  <span>Dashboards</span>
                </span>
              </NavLink>
            </div>

            <div className="space-y-1">
              <p className="px-4 pb-1 text-[11px] font-semibold text-slate-400 tracking-wider flex items-center gap-1.5">
                <Wrench className="w-3 h-3" />
                <span>Operations</span>
              </p>
              <NavLink to="/admin/cars" onClick={onClose} className={navLinkClass}>
                <span className="flex items-center gap-3">
                  <Car className="w-4 h-4 text-slate-300" />
                  <span>CRUD Cars</span>
                </span>
              </NavLink>
              <NavLink
                to="/admin/requests"
                onClick={onClose}
                className={navLinkClass}
              >
                <span className="flex items-center gap-3">
                  <ClipboardList className="w-4 h-4 text-slate-300" />
                  <span>Client Requests</span>
                </span>
                {pendingCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[11px] font-bold tabular-nums">
                    {pendingCount}
                  </span>
                )}
              </NavLink>
              <NavLink
                to="/admin/add-car"
                onClick={onClose}
                className={navLinkClass}
              >
                <span className="flex items-center gap-3">
                  <PlusCircle className="w-4 h-4 text-slate-300" />
                  <span>Add Car</span>
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[10px] font-bold tracking-wide">
                  Hot
                </span>
              </NavLink>
            </div>
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-white/10 space-y-1.5">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-rose-300 hover:text-white hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
