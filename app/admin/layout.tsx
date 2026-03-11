'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
      const pathname = usePathname();

      const menuItems = [
            { name: 'Dashboard', icon: '📊', path: '/admin/dashboard' },
            { name: 'Penyewa', icon: '👥', path: '/admin/tenants' },
            { name: 'Gudang Stok', icon: '📦', path: '/admin/inventory' },
            { name: 'Keuangan', icon: '💰', path: '/admin/finance' },
            { name: 'Broadcast', icon: '📢', path: '/admin/broadcast' },
            { name: 'Keamanan', icon: '🛡️', path: '/admin/security' },
      ];

      return (
            <div className="flex min-h-screen bg-[#FFFDF8] font-sans text-black selection:bg-[#faae2b] selection:text-black">

                  {/* SIDEBAR (KOTAK SOLID) */}
                  <aside className="w-72 bg-white border-r-[4px] border-black hidden lg:flex flex-col p-6 z-50 relative">
                        {/* LOGO */}
                        <div className="flex items-center gap-3 mb-12 px-2 group">
                              <motion.div
                                    whileHover={{ rotate: -10 }}
                                    className="w-12 h-12 bg-[#faae2b] border-[3px] border-black flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#000] transform rotate-3 transition-transform"
                              >
                                    P
                              </motion.div>
                              <h1 className="text-2xl font-black tracking-tighter uppercase">
                                    Prime<span className="text-[#faae2b]" style={{ WebkitTextStroke: '1px black' }}>Flow</span>
                              </h1>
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
                                                      className={`flex items-center gap-4 p-4 border-[3px] font-black uppercase tracking-widest text-xs transition-all duration-200 ${isActive
                                                                  ? 'bg-[#FF90E8] border-black shadow-[6px_6px_0px_#000] translate-x-2 -translate-y-1'
                                                                  : 'bg-[#FFFDF8] border-transparent hover:border-black text-gray-600 hover:text-black hover:bg-white'
                                                            }`}
                                                >
                                                      <span className="text-xl flex-shrink-0">{item.icon}</span>
                                                      <span className="mt-1">{item.name}</span>
                                                      {isActive && (
                                                            <span className="ml-auto w-2 h-2 bg-black rounded-full animate-ping"></span>
                                                      )}
                                                </motion.div>
                                          </Link>
                                    );
                              })}
                        </nav>

                        {/* PROFIL OVERLORD (Di bawah Sidebar) */}
                        <div className="pt-6 mt-6 border-t-[4px] border-black">
                              <motion.div
                                    whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                    className="p-4 bg-[#23A094] text-white border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-center gap-4 cursor-pointer transition-all transform rotate-1"
                              >
                                    <div className="w-10 h-10 bg-white text-black border-[3px] border-black flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_#000] transform -rotate-3">
                                          👑
                                    </div>
                                    <div>
                                          <p className="text-xs font-black uppercase tracking-widest leading-none">Boss Chesta</p>
                                          <p className="text-[9px] bg-black text-[#faae2b] px-2 py-0.5 font-bold uppercase mt-1 inline-block border border-black shadow-[2px_2px_0px_#000]">
                                                Supreme Admin
                                          </p>
                                    </div>
                              </motion.div>
                        </div>
                  </aside>

                  {/* MAIN CONTENT AREA */}
                  <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">

                        {/* TOP HEADER */}
                        <header className="h-20 bg-white border-b-[4px] border-black flex items-center justify-between px-6 md:px-10 z-40 flex-shrink-0">
                              <div className="flex items-center gap-3">
                                    <div className="hidden sm:flex items-center gap-2 bg-[#FFFDF8] border-[3px] border-black px-3 py-1 shadow-[4px_4px_0px_#000]">
                                          <div className="w-3 h-3 bg-[#faae2b] border-[2px] border-black animate-pulse"></div>
                                          <span className="text-[10px] font-black uppercase tracking-widest mt-0.5">System Online</span>
                                    </div>
                              </div>

                              <div className="flex items-center gap-6">
                                    <div className="text-right hidden md:block bg-[#FFFDF8] border-[3px] border-black px-4 py-1 shadow-[4px_4px_0px_#000] transform -rotate-1">
                                          <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Global Fee (Hari Ini)</p>
                                          <p className="text-base font-black text-black">Rp 1.250.000</p>
                                    </div>

                                    <motion.button
                                          whileHover={{ y: -4, x: -4, boxShadow: '4px 4px 0px #000' }}
                                          whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                          className="w-12 h-12 bg-[#faae2b] border-[3px] border-black flex items-center justify-center text-xl shadow-[4px_4px_0px_#000] transition-all"
                                    >
                                          🔔
                                    </motion.button>
                              </div>
                        </header>

                        {/* AREA HALAMAN (Dengan Background Pattern) */}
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