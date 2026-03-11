'use client';

import { motion } from 'framer-motion';

export default function WithdrawPage() {
      return (
            <div className="max-w-4xl space-y-10 font-sans text-black pb-10">

                  {/* SALDO BOX (MESIN ATM BRUTAL) */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="bg-[#23A094] p-10 border-[4px] border-black shadow-[8px_8px_0px_#000] text-white relative overflow-hidden transform rotate-1 transition-transform hover:rotate-0"
                  >
                        {/* Dekorasi Garis Miring */}
                        <div className="absolute top-0 right-0 w-40 h-full bg-white opacity-20 border-l-[4px] border-black transform skew-x-12 translate-x-10"></div>

                        <div className="relative z-10">
                              <p className="text-[10px] font-black uppercase tracking-widest mb-4 bg-black inline-block px-3 py-1 shadow-[2px_2px_0px_#faae2b] transform -rotate-2">
                                    Saldo Siap Cair 💵
                              </p>
                              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase" style={{ WebkitTextStroke: '2px black' }}>
                                    Rp 550.000
                              </h2>
                              <p className="mt-6 text-xs font-bold uppercase border-l-[4px] border-[#faae2b] pl-4 text-white">
                                    Pastikan data rekening/e-wallet lu udah bener sebelum narik cuan!
                              </p>
                        </div>
                  </motion.div>

                  {/* FORM PENARIKAN (NGOTAK) */}
                  <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-8 md:p-10 border-[4px] border-black shadow-[8px_8px_0px_#000] relative"
                  >
                        {/* Label Pojokan */}
                        <div className="absolute -top-5 -right-5 bg-[#faae2b] border-[3px] border-black p-3 shadow-[4px_4px_0px_#000] transform rotate-12 text-2xl">
                              🏧
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                              {/* Select Input Dropdown Ngotak */}
                              <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest ml-1">Metode Pencairan</label>
                                    <div className="relative group">
                                          <select className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#FF90E8] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold uppercase appearance-none cursor-pointer">
                                                <option>DANA (0858xxxx7232)</option>
                                                <option>BANK BCA (8820xxxx11)</option>
                                                <option>OVO (0812xxxx9999)</option>
                                          </select>
                                          {/* Panah Dropdown Custom */}
                                          <div className="absolute right-4 top-1/2 -translate-y-1/2 font-black pointer-events-none">▼</div>
                                    </div>
                              </div>

                              {/* Number Input Ngotak */}
                              <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest ml-1">Jumlah Penarikan (IDR)</label>
                                    <div className="relative group">
                                          <input
                                                type="number"
                                                placeholder="Min. Rp 50.000"
                                                className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#faae2b] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold placeholder:text-gray-500"
                                          />
                                          <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-gray-400">Rp</span>
                                    </div>
                              </div>

                        </div>

                        {/* Tombol Tarik Bouncy */}
                        <motion.button
                              whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                              whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                              className="w-full mt-10 bg-[#FF90E8] text-black border-[4px] border-black py-5 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all flex items-center justify-center gap-2"
                        >
                              Ajukan Penarikan Saldo 💸
                        </motion.button>
                  </motion.div>

                  {/* SAMSUL AI WARNING (COMIC STRIP) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="p-8 bg-[#faae2b] border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col md:flex-row items-center gap-6 transform -rotate-1 transition-transform"
                  >
                        <div className="w-16 h-16 bg-white border-[4px] border-black flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] flex-shrink-0 transform rotate-6">🤖</div>
                        <div className="bg-white border-[4px] border-black p-5 shadow-[4px_4px_0px_#000] relative w-full md:w-auto">
                              {/* Comic Tail */}
                              <div className="absolute -left-4 top-6 w-6 h-6 bg-white border-b-[4px] border-l-[4px] border-black transform rotate-45 hidden md:block"></div>

                              <h5 className="text-black font-black text-sm uppercase tracking-widest mb-1 inline-block bg-[#23A094] text-white px-2 py-1 border-2 border-black">Samsul AI Info</h5>
                              <p className="text-sm font-bold uppercase leading-relaxed">
                                    "Samsul ingetin ya: WD diproses manual sama <span className="text-[#FF90E8] font-black" style={{ WebkitTextStroke: '0.5px black' }}>Boss Chesta</span> biasanya 1-10 menit. Kalo belum cair, sabar! Boss lu lagi ngopi atau lagi koding di warnet ngerombak UI Neobrutalism!"
                              </p>
                        </div>
                  </motion.div>

            </div>
      );
}