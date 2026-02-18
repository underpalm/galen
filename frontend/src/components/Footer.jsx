import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 bg-white border-t border-gray-100">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1.5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-pink-400">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="currentColor"/>
            </svg>
            <span className="text-lg font-semibold text-gray-900">Galen</span>
          </a>

          {/* Links */}
          <nav className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
            <a href="mailto:contact@galenai.com" className="hover:text-gray-900 transition-colors">Contact</a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-gray-400">
            © 2025 Galen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
