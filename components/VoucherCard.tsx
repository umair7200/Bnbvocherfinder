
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
    <div className="bg-[#111111] border border-[#333333] rounded-xl p-5 hover:border-[#00D4FF] transition-all group shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-1 rounded uppercase tracking-wider">
          {voucher.sourceLabel}
        </span>
        <button 
          onClick={handleCopy}
          className={`text-xs px-3 py-1.5 rounded-md font-medium transition-colors ${
            copied 
              ? 'bg-green-500 text-white' 
              : 'bg-[#222222] text-[#FFFFFF] hover:bg-[#333333]'
          }`}
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
      
      <h3 className="text-2xl font-mono font-bold text-white mb-2 tracking-tight">
        {voucher.code}
      </h3>
      
      <p className="text-[#999999] text-sm leading-relaxed">
        {voucher.description}
      </p>
      
      <div className="mt-4 pt-4 border-t border-[#333333] flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
        <span className="text-[10px] text-[#999999] uppercase font-semibold">Live Discoveries</span>
      </div>
    </div>
  );
};

export default VoucherCard;
