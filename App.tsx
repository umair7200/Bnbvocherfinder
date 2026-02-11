
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import VoucherCard from './components/VoucherCard';
import { fetchLatestBinanceVouchers } from './services/geminiService';
import { SearchResult } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const searchVouchers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestBinanceVouchers();
      setResult(data);
    } catch (err) {
      setError("Failed to fetch OKX promos. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    searchVouchers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-black">
      <Header />
      
      <main className="flex-grow max-w-6xl mx-auto w-full px-4 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">Latest OKX Discoveries</h2>
          <button 
            onClick={searchVouchers}
            disabled={loading}
            className="flex items-center gap-2 bg-white hover:bg-gray-200 text-black px-6 py-2.5 rounded-lg font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-1" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Analyzing Web...
              </>
            ) : (
              'Scan for New Codes'
            )}
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-8 flex items-center gap-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-50">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-[#111111] border border-[#333333] h-48 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {result && result.vouchers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {result.vouchers.slice(0, 10).map((voucher, index) => (
                  <VoucherCard key={index} voucher={voucher} />
                ))}
              </div>
            ) : result && (
              <div className="text-center py-20 bg-[#111111] rounded-2xl border border-[#333333]">
                <div className="text-6xl mb-4">🌑</div>
                <h3 className="text-xl font-bold text-white">No codes found in the last 20h</h3>
                <p className="text-[#999999] mt-2 max-w-md mx-auto">
                  Gemini couldn't find any confirmed OKX promo codes published in the last 20 hours. Try refreshing in a few hours.
                </p>
              </div>
            )}

            {result && result.text && (
              <div className="mt-12 bg-[#111111] rounded-2xl border border-[#333333] p-6 md:p-8">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#00D4FF]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10a7.969 7.969 0 013.5-.804c1.255 0 2.443.29 3.5.804V4.804zM11 4.804A7.969 7.969 0 0114.5 4c1.255 0 2.443.29 3.5.804v10a7.969 7.969 0 00-3.5-.804c-1.255 0-2.443.29-3.5.804V4.804z" />
                  </svg>
                  Search Insights & Summary
                </h3>
                <div className="prose prose-invert max-w-none text-[#EAECEF] whitespace-pre-wrap text-sm leading-relaxed">
                  {result.text.split('CODE_START')[0]}
                </div>

                {result.sources.length > 0 && (
                  <div className="mt-8 pt-8 border-t border-[#333333]">
                    <h4 className="text-sm font-bold text-[#999999] uppercase tracking-widest mb-4">Verification Sources</h4>
                    <ul className="space-y-2">
                      {result.sources.map((source, idx) => (
                        <li key={idx}>
                          <a 
                            href={source.uri} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#00D4FF] hover:underline text-sm inline-flex items-center gap-2"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            {source.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="py-8 px-4 border-t border-[#333333] text-center text-[#999999] text-xs">
        <div className="max-w-6xl mx-auto">
          <p>© {new Date().getFullYear()} OKX Promo Radar. Powered by Gemini AI Search.</p>
          <p className="mt-2">Disclaimer: Always verify promo codes on the official OKX platform. Validity is not guaranteed.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
