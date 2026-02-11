
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 border-b border-[#2B3139] bg-[#1E2329]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-[#F3BA2F] p-2 rounded-lg">
            <svg className="w-8 h-8 text-[#0B0E11]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L4.5 12L12 22L19.5 12L12 2ZM12 6.5L16 12L12 17.5L8 12L12 6.5Z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Binance Voucher Radar</h1>
            <p className="text-[#929AA5] text-sm">Real-time search for valid promo codes</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-[#929AA5] bg-[#0B0E11] px-4 py-2 rounded-full border border-[#2B3139]">
          <span className="inline-block w-2 h-2 bg-yellow-500 rounded-full animate-ping" />
          Live Web Monitoring (Last 48h)
        </div>
      </div>
    </header>
  );
};

export default Header;
