import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      style={{
        background: '#FAFAF9',
        borderTop: '1px solid #E5E2DB',
        padding: '32px 0',
      }}
    >
      <div className="max-w-[1100px] mx-auto px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: '18px',
                color: '#0A0A0A',
                letterSpacing: '-0.02em',
              }}
            >
              Obnone
            </span>
          </Link>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Contact'].map(link => (
              <a
                key={link}
                href={link === 'Contact' ? 'mailto:contact@galenai.com' : '#'}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  fontSize: '13px',
                  color: '#8A8A8A',
                  textDecoration: 'none',
                  transition: 'color 150ms ease-out',
                }}
                onMouseEnter={e => e.target.style.color = '#1A1A1A'}
                onMouseLeave={e => e.target.style.color = '#8A8A8A'}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 400,
              fontSize: '11px',
              letterSpacing: '0.05em',
              color: '#B8B8B8',
            }}
          >
            © 2025 Obnone. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
