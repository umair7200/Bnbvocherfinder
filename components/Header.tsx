
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 border-b border-[#333333] bg-[#111111]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg">
            <svg className="w-8 h-8 text-black" viewBox="0 0 24 24" fill="currentColor">
               <rect x="2" y="2" width="20" height="20" rx="2" fill="black" />
               <path d="M6 6h12v12H6z" fill="white" />
               <rect x="9" y="9" width="6" height="6" fill="black" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">OKX Promo Radar</h1>
            <p className="text-[#999999] text-sm">Real-time search for OKX codes & rewards</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-[#999999] bg-[#000000] px-4 py-2 rounded-full border border-[#333333]">
          <span className="inline-block w-2 h-2 bg-[#00D4FF] rounded-full animate-ping" />
          Web Scanning (Last 20h)
        </div>
      </div>
    </header>
  );
};

export default Header;
