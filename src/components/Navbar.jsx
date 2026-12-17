import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, isAdmin } = useAuth();
  const { uniqueCarsCount, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 frost-header border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-extrabold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 hover:text-blue-600 transition-colors"
        >
          AvtoIjara
        </Link>

        {/* Zone 2: Clean Single-Line Links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors hover:text-zinc-950 ${
              location.pathname === '/'
                ? 'border-blue-600 text-zinc-950 font-semibold'
                : 'border-transparent'
            }`}
          >
            Bosh sahifa
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('katalog')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors hover:text-zinc-950 cursor-pointer"
          >
            Avtomobillar
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('haqimizda')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors hover:text-zinc-950 cursor-pointer"
          >
            Biz haqimizda
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('aloqa')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors hover:text-zinc-950 cursor-pointer"
          >
            Aloqa
          </button>
          <Link
            to="/add"
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors hover:text-zinc-950 ${
              location.pathname === '/add'
                ? 'border-blue-600 text-blue-600 font-semibold'
                : 'border-transparent'
            }`}
          >
            Mashina taklif qilish
          </Link>
        </nav>

        {/* Zone 3: Cart & Auth */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Savatni ochish"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-900 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {uniqueCarsCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {uniqueCarsCount}
              </span>
            )}
          </button>

          {currentUser ? (
            <Link
              to={isAdmin ? '/admin' : '/profile'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950 text-white text-sm font-semibold hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0"
            >
              <User className="w-4 h-4" />
              <span className="max-w-[120px] truncate">
                {isAdmin ? 'Admin Panel' : currentUser.name}
              </span>
            </Link>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              Kirish
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menyuni ochish"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 bg-white text-zinc-700 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 bg-white px-4 py-4 space-y-1.5">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
          >
            Bosh sahifa
          </Link>
          <button
            type="button"
            onClick={() => handleSectionLink('katalog')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Avtomobillar
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('haqimizda')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Biz haqimizda
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('aloqa')}
            className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-100"
          >
            Aloqa
          </button>
          <Link
            to="/add"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-blue-600 hover:bg-blue-50"
          >
            Mashina taklif qilish
          </Link>
        </div>
      )}
    </header>
  );
}
