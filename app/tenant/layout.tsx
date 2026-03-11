'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function TenantLayout({ children }: { children: React.ReactNode }) {
      const pathname = usePathname();

      const menuItems = [
            { name: 'Dashboard', icon: '📊', path: '/tenant/dashboard' },
            { name: 'Gudang Stok', icon: '📦', path: '/tenant/mystock' },
            { name: 'Pasar Kulakan', icon: '🛒', path: '/tenant/buy-stock' },
            { name: 'Riwayat Cuan', icon: '📜', path: '/tenant/history' },
            { name: 'Tarik Saldo', icon: '💸', path: '/tenant/withdraw' },
      ];

      return (
            <div className="flex min-h-screen bg-[#FFFDF8] font-sans text-black selection:bg-[#faae2b] selection:text-black">

                  {/* SIDEBAR TENANT (KOTAK SOLID) */}
                  <aside className="w-64 bg-white border-r-[4px] border-black hidden lg:flex flex-col p-6 z-50 relative">
                        {/* LOGO TOKO */}
                        <div className="mb-12 px-2">
                              <div className="inline-block bg-black text-white px-2 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#23A094] mb-3 transform -rotate-2">
                                    Panel Juragan 👑
                              </div>
                              <h1 className="text-3xl font-black uppercase tracking-tighter leading-none mb-2">
                                    Agastra <span className="text-[#23A094]" style={{ WebkitTextStroke: '1px black' }}>Store</span>
                              </h1>
                              <p className="text-[9px] font-bold tracking-[0.2em] bg-[#FFFDF8] border-2 border-black inline-block px-2">POWERED BY PRIMEFLOW</p>
                        </div>

                        {/* NAVIGASI MENU */}
                        <nav className="flex-1 space-y-3">
                              {menuItems.map((item) => {
                                    const isActive = pathname === item.path;
                                    return (
                                          <Link key={item.path} href={item.path} className="block">
                                                <motion.div
                                                      whileHover={!isActive ? { x: 4, y: -4, boxShadow: '6px 6px 0px #000' } : {}}
                                                      whileTap={!isActive ? { x: 0, y: 0, boxShadow: '0px 0px 0px #000' } : {}}
                                                      className={`flex items-center gap-4 p-4 border-[3px] font-black uppercase tracking-widest text-[10px] transition-all duration-200 ${isActive
                                                                  ? 'bg-[#faae2b] border-black shadow-[6px_6px_0px_#000] translate-x-2 -translate-y-1'
                                                                  : 'bg-[#FFFDF8] border-transparent hover:border-black text-gray-600 hover:text-black hover:bg-white'
                                                            }`}
                                                >
                                                      <span className="text-xl flex-shrink-0">{item.icon}</span>
                                                      <span className="mt-0.5">{item.name}</span>
                                                </motion.div>
                                          </Link>
                                    );
                              })}
                        </nav>

                        {/* INFO MASA SEWA (NGOTAK) */}
                        <div className="mt-auto pt-6 border-t-[4px] border-black">
                              <div className="bg-white border-[3px] border-black p-4 shadow-[4px_4px_0px_#000] transform rotate-1">
                                    <p className="text-[9px] font-black uppercase tracking-widest bg-black text-white px-2 py-0.5 inline-block mb-1">Masa Sewa Bot</p>
                                    <p className="text-xl font-black tracking-tight text-[#FF4545]">24 Hari Lagi</p>
                                    <button className="w-full mt-3 bg-[#faae2b] border-[2px] border-black py-2 text-[9px] font-black uppercase tracking-widest shadow-[2px_2px_0px_#000] hover:bg-black hover:text-white transition-colors">
                                          Perpanjang
                                    </button>
                              </div>
                        </div>
                  </aside>

                  {/* MAIN CONTENT AREA */}
                  <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">

                        {/* TOP HEADER */}
                        <header className="h-20 bg-white border-b-[4px] border-black flex items-center justify-between px-6 md:px-10 z-40 flex-shrink-0">

                              {/* Status Bot Ngotak */}
                              <div className="flex items-center gap-2 bg-[#23A094] border-[3px] border-black px-4 py-2 shadow-[4px_4px_0px_#000] transform -rotate-1">
                                    <div className="w-3 h-3 bg-white border-2 border-black rounded-full animate-pulse"></div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-white mt-0.5">Bot Online</span>
                              </div>

                              <div className="flex items-center gap-6">
                                    {/* Saldo Jualan Tiket */}
                                    <div className="text-right hidden md:block bg-[#FFFDF8] border-[3px] border-black px-4 py-1 shadow-[4px_4px_0px_#000] transform rotate-1">
                                          <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Saldo Penghasilan</p>
                                          <p className="text-lg font-black text-black">Rp 550.000</p>
                                    </div>

                                    <motion.button
                                          whileHover={{ y: -4, x: -4, boxShadow: '4px 4px 0px #000' }}
                                          whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                          className="w-12 h-12 bg-white border-[3px] border-black flex items-center justify-center text-xl shadow-[4px_4px_0px_#000] hover:bg-[#FF90E8] transition-colors"
                                    >
                                          🔔
                                    </motion.button>
                              </div>
                        </header>

                        {/* AREA HALAMAN (Background Grid Pattern) */}
                        <div
                              className="flex-1 overflow-y-auto p-6 md:p-10"
                              style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}
                        >
                              {children}
                        </div>
                  </main>
            </div>
      );
}