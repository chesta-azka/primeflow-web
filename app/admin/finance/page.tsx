'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FinancePage() {
      const [activeTab, setActiveTab] = useState('requests'); // requests | history

      // Data Dummy Request WD dari Penyewa
      const wdRequests = [
            { id: 1, tenant: 'Agastra Premium', amount: 550000, method: 'DANA', target: '0812345678xx', date: '10 Menit Lalu' },
            { id: 2, tenant: 'Zeka Store', amount: 1200000, method: 'BANK BCA', target: '882019xxxx', date: '1 Jam Lalu' },
      ];

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* HEADER: KAS NEGARA PRIMEFLOW */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative p-8 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
                  >
                        <div className="relative z-10">
                              <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#23A094] mb-3 transform rotate-1">
                                    Brankas Pusat 🏦
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                                    Kas <span className="text-[#23A094]" style={{ WebkitTextStroke: '2px black' }}>Negara</span>
                              </h2>
                        </div>
                        <div className="bg-[#faae2b] border-[3px] border-black p-4 shadow-[4px_4px_0px_#000] transform -rotate-2">
                              <p className="text-[10px] font-black uppercase tracking-widest">Sisa Saldo Kas Utama</p>
                              <p className="text-2xl font-black tracking-tight mt-1">Rp 125.400.000</p>
                        </div>
                  </motion.div>

                  {/* GLOBAL REVENUE CARDS (KOTAK NGOTAK) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                              { title: 'Total Fee (Cuan Boss)', val: 'Rp 12.4M', desc: '+12% Dari Bulan Lalu', bg: '#FF90E8' },
                              { title: 'Saldo Mengendap User', val: 'Rp 45.2M', desc: 'Total Saldo Seluruh Penyewa', bg: '#faae2b' },
                              { title: 'Penjualan Agastra', val: 'Rp 8.9M', desc: 'Hasil Jualan Stok Grosir', bg: '#FFF' },
                        ].map((card, i) => (
                              <motion.div
                                    key={i}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -6, x: -6, boxShadow: '8px 8px 0px #000' }}
                                    className="p-8 border-[4px] border-black shadow-[4px_4px_0px_#000] relative group transition-all"
                                    style={{ backgroundColor: card.bg }}
                              >
                                    {/* Aksen Striped pas di-hover */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }}></div>
                                    <p className="relative z-10 text-[10px] font-black uppercase tracking-widest mb-4 bg-white inline-block px-2 py-1 border-2 border-black">{card.title}</p>
                                    <h3 className="relative z-10 text-4xl font-black uppercase tracking-tighter mb-4">{card.val}</h3>
                                    <p className="relative z-10 text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2 py-1 inline-block">{card.desc}</p>
                              </motion.div>
                        ))}
                  </div>

                  {/* WITHDRAWAL MANAGEMENT (NGOTAK) */}
                  <div className="bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col">
                        {/* Header Tab Withdraw */}
                        <div className="p-6 border-b-[4px] border-black bg-[#FFFDF8] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                              <div>
                                    <h3 className="text-2xl font-black uppercase tracking-tighter">Antrian <span className="text-[#FF90E8]" style={{ WebkitTextStroke: '1px black' }}>Penarikan</span></h3>
                                    <p className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-70">Acc pencairan duit penyewa di sini.</p>
                              </div>

                              <div className="flex bg-black p-1 border-2 border-black shadow-[2px_2px_0px_#faae2b]">
                                    <button
                                          onClick={() => setActiveTab('requests')}
                                          className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'requests' ? 'bg-[#faae2b] text-black border-2 border-black' : 'text-white hover:bg-white/10'}`}
                                    >
                                          Menunggu (Pending)
                                    </button>
                                    <button
                                          onClick={() => setActiveTab('history')}
                                          className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-[#23A094] text-white border-2 border-black' : 'text-white hover:bg-white/10'}`}
                                    >
                                          Riwayat Selesai
                                    </button>
                              </div>
                        </div>

                        {/* List Request */}
                        <div className="p-6 md:p-8 bg-[#FFFDF8]">
                              <div className="grid grid-cols-1 gap-6">
                                    {wdRequests.map((req) => (
                                          <motion.div
                                                key={req.id}
                                                whileHover={{ scale: 1.01 }}
                                                className="bg-white border-[3px] border-black p-6 shadow-[4px_4px_0px_#000] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-all"
                                          >
                                                <div className="flex items-center gap-6">
                                                      <div className="w-14 h-14 bg-[#faae2b] border-[3px] border-black flex items-center justify-center text-2xl shadow-[2px_2px_0px_#000] transform -rotate-3">💸</div>
                                                      <div>
                                                            <h4 className="font-black uppercase text-lg tracking-tight">{req.tenant}</h4>
                                                            <p className="text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2 py-0.5 mt-1 inline-block">
                                                                  {req.method} • {req.target}
                                                            </p>
                                                      </div>
                                                </div>

                                                <div className="w-full md:w-auto text-left md:text-right flex flex-col md:flex-row items-start md:items-center gap-6 border-t-[3px] border-black md:border-none pt-4 md:pt-0">
                                                      <div>
                                                            <p className="text-2xl font-black tracking-tight">Rp {req.amount.toLocaleString()}</p>
                                                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-1">{req.date}</p>
                                                      </div>
                                                      <div className="flex gap-3 w-full md:w-auto">
                                                            <motion.button
                                                                  whileTap={{ scale: 0.9 }}
                                                                  className="flex-1 md:flex-none bg-[#23A094] text-white font-black px-6 py-3 text-[10px] uppercase tracking-widest border-[3px] border-black shadow-[2px_2px_0px_#000] hover:bg-black hover:shadow-none transition-all"
                                                            >
                                                                  Setujui
                                                            </motion.button>
                                                            <motion.button
                                                                  whileTap={{ scale: 0.9 }}
                                                                  className="flex-1 md:flex-none bg-white text-black font-black px-6 py-3 text-[10px] uppercase tracking-widest border-[3px] border-black shadow-[2px_2px_0px_#000] hover:bg-[#FF4545] hover:text-white transition-all"
                                                            >
                                                                  Tolak
                                                            </motion.button>
                                                      </div>
                                                </div>
                                          </motion.div>
                                    ))}
                              </div>
                        </div>
                  </div>

                  {/* SAMSUL MONITORING FOOTER (Comic Pop Art) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="p-6 bg-[#FF90E8] border-[4px] border-black shadow-[6px_6px_0px_#000] flex flex-col md:flex-row items-center gap-6 transform -rotate-1 transition-transform"
                  >
                        <div className="w-16 h-16 bg-white border-[3px] border-black flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] flex-shrink-0">🤖</div>
                        <p className="text-sm font-bold leading-relaxed uppercase">
                              "Boss Chesta, ada penarikan gede dari <span className="bg-white px-1 border-2 border-black">Agastra Premium</span>. Udah dicek mutasi di Tripay belum? Kalo aman langsung sikat **Setujui** biar penyewanya seneng dan makin rajin jualan!"
                        </p>
                  </motion.div>

            </div>
      );
}