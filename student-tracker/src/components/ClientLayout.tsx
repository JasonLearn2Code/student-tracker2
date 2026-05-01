'use client';

import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      {/* Mobile Hamburger Button */}
      {isMobile && (
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-white rounded-lg shadow-lg text-gray-900 hover:bg-gray-100"
          >
            {/* Hamburger Icon */}
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transform transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transform transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </div>
          </button>
        </div>
      )}

      {/* Overlay for mobile */}
      {isMobile && mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div className={`flex flex-1 ${isMobile ? 'flex-col' : 'flex-row'}`}>
        {/* Sidebar - pass mobile state */}
        <div className={`${isMobile && mobileMenuOpen ? 'fixed inset-0 z-50 w-64' : ''}`}>
          <Sidebar isMobile={isMobile} mobileOpen={mobileMenuOpen} setMobileOpen={setMobileMenuOpen} />
        </div>

        {/* Main Content */}
        <main className={`flex-1 overflow-y-auto bg-gray-50 ${isMobile ? 'min-h-screen' : ''}`}>
          {/* Mobile spacer for fixed button */}
          {isMobile && <div className="h-16" />}
          {children}
        </main>
      </div>
    </>
  );
}
