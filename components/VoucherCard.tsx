
import React, { useState } from 'react';
import { VoucherCode } from '../types';

interface VoucherCardProps {
  voucher: VoucherCode;
}

const VoucherCard: React.FC<VoucherCardProps> = ({ voucher }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(voucher.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111111] border border-[#222222] rounded-xl p-6 hover:border-[#00D4FF] transition-all group shadow-[0_4px_20px_rgba(0,0,0,0.5)] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D4FF]/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-[#00D4FF]/10 transition-all" />
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <span className="text-[10px] font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-2.5 py-1 rounded-md uppercase tracking-[0.15em]">
          {voucher.sourceLabel}
        </span>
        <button 
          onClick={handleCopy}
          className={`text-[11px] px-3.5 py-1.5 rounded-md font-bold transition-all transform active:scale-95 ${
            copied 
              ? 'bg-[#00D4FF] text-black shadow-[0_0_15px_rgba(0,212,255,0.4)]' 
              : 'bg-[#222222] text-white hover:bg-[#333333]'
          }`}
        >
          {copied ? 'COPIED' : 'COPY'}
        </button>
      </div>
      
      <div className="relative z-10">
        <h3 className="text-3xl font-mono font-black text-white mb-3 tracking-tighter group-hover:text-[#00D4FF] transition-colors">
          {voucher.code}
        </h3>
        
        <p className="text-[#999999] text-sm leading-relaxed min-h-[40px]">
          {voucher.description}
        </p>
      </div>
      
      <div className="mt-6 pt-5 border-t border-[#222222] flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse shadow-[0_0_8px_#00D4FF]" />
          <span className="text-[10px] text-[#666666] uppercase font-bold tracking-widest">Active</span>
        </div>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <svg className="w-4 h-4 text-[#333333]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default VoucherCard;
