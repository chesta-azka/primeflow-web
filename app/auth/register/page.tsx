'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function RegisterPage() {
      const [selectedPkg, setSelectedPkg] = useState('A');
      const [price, setPrice] = useState('55.000');

      const packages = [
            { id: 'A', name: 'PAKET A', price: '55.000', desc: 'WA Foundation' },
            { id: 'B', name: 'PAKET B', price: '110.000', desc: 'Cross-Platform' },
            { id: 'C', name: 'PAKET C', price: '165.000', desc: 'Web Catalog' },
            { id: 'D', name: 'PAKET D', price: '200.000', desc: 'Kingdom Mode' },
      ];

      const handleSelect = (id: string, prc: string) => {
            setSelectedPkg(id);
            setPrice(prc);
      };

      return (
            <div className="min-h-screen bg-[#FFFDF8] text-black selection:bg-[#FF90E8] selection:text-black font-sans flex items-center justify-center p-6 lg:p-12 relative overflow-hidden"
                  style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}>

                  {/* BACKGROUND FLOATING DECORATIONS */}
                  <motion.div
                        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute top-10 right-20 w-20 h-20 bg-[#23A094] border-[3px] border-black shadow-[4px_4px_0px_#000] hidden lg:block"
                  />
                  <motion.div
                        animate={{ x: [0, 20, 0], rotate: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="absolute bottom-10 left-10 w-16 h-16 bg-[#FF90E8] border-[3px] border-black shadow-[4px_4px_0px_#000] hidden lg:block"
                  />

                  <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                        className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-5 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] z-10"
                  >
                        {/* LEFT SIDE: INFO & SAMSUL (Kuning Ngejreng) */}
                        <div className="lg:col-span-2 bg-[#faae2b] p-10 border-b-[4px] lg:border-b-0 lg:border-r-[4px] border-black flex flex-col justify-between relative overflow-hidden">
                              {/* Aksen Garis di Background Kiri */}
                              <div className="absolute top-0 right-0 w-32 h-full border-l-[4px] border-black opacity-10 transform skew-x-12 translate-x-10"></div>

                              <div className="relative z-10">
                                    <Link href="/" className="inline-flex items-center gap-2 mb-10 group">
                                          <motion.div
                                                whileHover={{ rotate: -10 }}
                                                className="w-10 h-10 bg-white border-[3px] border-black flex items-center justify-center font-black text-xl shadow-[4px_4px_0px_#000]"
                                          >
                                                P
                                          </motion.div>
                                          <h1 className="text-2xl font-black uppercase tracking-tight">Prime<span className="text-white" style={{ WebkitTextStroke: '1px black' }}>Flow</span></h1>
                                    </Link>

                                    <h2 className="text-4xl font-black uppercase mb-6 leading-tight tracking-tighter">
                                          Mulai Kerajaan <br />
                                          <span className="bg-white px-2 py-1 border-[3px] border-black shadow-[4px_4px_0px_#000] inline-block mt-2 transform -rotate-2">
                                                Auto Order!
                                          </span>
                                    </h2>

                                    <div className="space-y-5 mt-10">
                                          <div className="flex items-start gap-4">
                                                <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-black flex-shrink-0 shadow-[2px_2px_0px_#FFF]">1</div>
                                                <p className="text-sm font-bold leading-snug">Pilih paket bot sesuai ambisi cuan lu hari ini.</p>
                                          </div>
                                          <div className="flex items-start gap-4">
                                                <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-black flex-shrink-0 shadow-[2px_2px_0px_#FFF]">2</div>
                                                <p className="text-sm font-bold leading-snug">Sistem Golang kita bakal setup bot lu dalam hitungan detik.</p>
                                          </div>
                                    </div>
                              </div>

                              {/* SAMSUL AI ADVICE (Comic Strip Style) */}
                              <motion.div
                                    whileHover={{ scale: 1.02, rotate: 1 }}
                                    className="mt-12 p-5 bg-white border-[3px] border-black shadow-[4px_4px_0px_#000] relative z-10 transform rotate-1"
                              >
                                    <div className="flex items-center gap-3 mb-2">
                                          <div className="text-3xl">🤖</div>
                                          <span className="text-xs font-black uppercase tracking-widest bg-black text-white px-2 py-1">Samsul AI</span>
                                    </div>
                                    <p className="text-xs font-bold leading-relaxed">
                                          "Boss Chesta nyaranin ambil <span className="text-[#FF90E8] font-black" style={{ WebkitTextStroke: '0.5px black' }}>PAKET D</span>. Domain sendiri bikin pembeli makin percaya, saldo Agastra lu dijamin muter terus!"
                                    </p>
                              </motion.div>
                        </div>

                        {/* RIGHT SIDE: REGISTRATION FORM */}
                        <div className="lg:col-span-3 p-10 lg:p-12 bg-white">
                              <form className="space-y-6">

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                          <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest ml-1">Nama Lengkap</label>
                                                <input type="text" placeholder="John Doe" className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold placeholder:text-gray-400" />
                                          </div>
                                          <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest ml-1">No. WhatsApp</label>
                                                <input type="text" placeholder="08xxxxxxxxxx" className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold placeholder:text-gray-400" />
                                          </div>
                                    </div>

                                    <div className="space-y-2">
                                          <label className="text-xs font-black uppercase tracking-widest ml-1">Nama Toko (Tampil di Bot)</label>
                                          <input type="text" placeholder="Cth: Agastra Store" className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold placeholder:text-gray-400" />
                                    </div>

                                    {/* PACKAGE SELECTOR (INTERACTIVE NEOBRUTALISM BUTTONS) */}
                                    <div className="space-y-3 pt-2">
                                          <label className="text-xs font-black uppercase tracking-widest ml-1">Pilih Senjata (Paket Bot)</label>
                                          <div className="grid grid-cols-2 gap-4">
                                                {packages.map((pkg) => {
                                                      const isSelected = selectedPkg === pkg.id;
                                                      return (
                                                            <button
                                                                  key={pkg.id}
                                                                  type="button"
                                                                  onClick={() => handleSelect(pkg.id, pkg.price)}
                                                                  className={`p-4 border-[3px] border-black text-left transition-all duration-200 
                        ${isSelected
                                                                              ? 'bg-[#faae2b] translate-y-1 translate-x-1 shadow-[0px_0px_0px_#000]'
                                                                              : 'bg-[#FFFDF8] shadow-[4px_4px_0px_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_#000]'
                                                                        }`}
                                                            >
                                                                  <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${isSelected ? 'text-black' : 'text-gray-500'}`}>
                                                                        {pkg.name}
                                                                  </p>
                                                                  <p className="text-lg font-black tracking-tight">Rp {pkg.price}</p>
                                                                  <p className={`text-[9px] font-bold uppercase mt-1 ${isSelected ? 'text-black' : 'text-gray-400'}`}>
                                                                        {pkg.desc}
                                                                  </p>
                                                            </button>
                                                      );
                                                })}
                                          </div>
                                    </div>

                                    <div className="space-y-2 pt-2">
                                          <label className="text-xs font-black uppercase tracking-widest ml-1">Password Baru</label>
                                          <input type="password" placeholder="Minimal 8 karakter" className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#FF90E8] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold placeholder:text-gray-400" />
                                    </div>

                                    {/* BILLING SUMMARY (NGOTAK) */}
                                    <div className="p-5 mt-6 bg-[#23A094] text-white border-[3px] border-black flex justify-between items-center shadow-[4px_4px_0px_#000] transform rotate-1 hover:rotate-0 transition-transform">
                                          <div className="text-xs font-black uppercase tracking-widest">Total Bayar:</div>
                                          <div className="text-2xl font-black tracking-tight">Rp {price}</div>
                                    </div>

                                    {/* SUBMIT BUTTON */}
                                    <div className="pt-2 space-y-4">
                                          <motion.button
                                                whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                type="button"
                                                className="w-full bg-[#FF90E8] text-black border-[3px] border-black py-5 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all"
                                          >
                                                Daftar & Setup Bot Sekarang 🚀
                                          </motion.button>

                                          <p className="text-center text-xs font-bold uppercase tracking-widest pt-2">
                                                Udah Punya Akun? <Link href="/auth/login" className="text-[#23A094] hover:underline decoration-[3px] underline-offset-4" style={{ WebkitTextStroke: '0.5px black' }}>Masuk Sini</Link>
                                          </p>
                                    </div>

                              </form>
                        </div>
                  </motion.div>
            </div>
      );
}