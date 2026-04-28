import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { path: '/', label: 'INICIO' },
  { path: '/gallery', label: 'CORTES' },
  { path: '/booking', label: 'RESERVAR' },
];

export function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/50">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo - Left */}
          <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
            <span className="text-xl">✂</span>
            <span className="text-sm md:text-base font-bold tracking-wider">
              <span className="text-white group-hover:text-amber-400 transition-colors">DIONIS</span>
              <span className="text-amber-500">BARBERSHOP</span>
            </span>
          </Link>

          {/* Desktop Nav - Right */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 rounded-lg',
                  location.pathname === link.path
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button - Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label="Menu"
          >
            <span className={cn(
              "w-6 h-0.5 bg-white transition-all duration-300",
              isMenuOpen && "rotate-45 translate-y-2"
            )} />
            <span className={cn(
              "w-6 h-0.5 bg-white transition-all duration-300",
              isMenuOpen && "opacity-0"
            )} />
            <span className={cn(
              "w-6 h-0.5 bg-white transition-all duration-300",
              isMenuOpen && "-rotate-45 -translate-y-2"
            )} />
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={cn(
          "md:hidden absolute top-14 left-0 right-0 bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-800/50 overflow-hidden transition-all duration-300",
          isMenuOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
        )}>
          <div className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={cn(
                  'px-6 py-3 text-sm font-medium tracking-wide transition-all duration-200',
                  location.pathname === link.path
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800/50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}