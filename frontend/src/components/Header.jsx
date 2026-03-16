import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../data/mockData';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    setIsMenuOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      if (location.pathname === '/') {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  };

  const isActive = (href) => location.pathname === href;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-250"
      style={{
        background: isScrolled ? 'rgba(250,250,249,0.92)' : 'rgba(250,250,249,0.55)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E5E2DB',
        boxShadow: isScrolled ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div className="max-w-[1100px] mx-auto px-10 py-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={() => window.scrollTo(0, 0)} style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '20px', color: '#0A0A0A', letterSpacing: '-0.02em' }}>
              Obnone
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map(link =>
              link.href.startsWith('#') ? (
                <a
                  key={link.id}
                  href={location.pathname === '/' ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="whitespace-nowrap transition-colors duration-150"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: '14px',
                    color: '#4A4A4A',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => e.target.style.color = '#0A0A0A'}
                  onMouseLeave={e => e.target.style.color = '#4A4A4A'}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.id}
                  to={link.href}
                  className="whitespace-nowrap transition-colors duration-150"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: isActive(link.href) ? 500 : 400,
                    fontSize: '14px',
                    color: isActive(link.href) ? '#0A0A0A' : '#4A4A4A',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => e.target.style.color = '#0A0A0A'}
                  onMouseLeave={e => e.target.style.color = isActive(link.href) ? '#0A0A0A' : '#4A4A4A'}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <Link
              to="/pre-order"
              className="inline-flex items-center gap-1 transition-all duration-150"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '13px',
                color: '#FFFFFF',
                background: '#0A0A0A',
                borderRadius: '8px',
                padding: '10px 20px',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                textDecoration: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#1A1A1A'}
              onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
            >
              Pre-Order <ArrowUpRight size={14} style={{ display: 'inline', marginLeft: '4px' }} />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2"
              style={{ color: '#4A4A4A' }}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
          <nav className="flex flex-col gap-4 py-4" style={{ borderTop: '1px solid #E5E2DB' }}>
            {navLinks.map(link =>
              link.href.startsWith('#') ? (
                <a
                  key={link.id}
                  href={location.pathname === '/' ? link.href : `/${link.href}`}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '14px', color: '#4A4A4A', textDecoration: 'none' }}
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.id}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: '14px', color: '#4A4A4A', textDecoration: 'none' }}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
