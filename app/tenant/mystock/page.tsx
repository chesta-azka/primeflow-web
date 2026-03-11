'use client';

import { motion } from 'framer-motion';

export default function MyStockPage() {
      const myStocks = [
            { id: 1, name: 'Netflix UHD 1 Month', qty: 12, category: 'Streaming', color: '#FF4545' },
            { id: 2, name: 'Spotify Individual', qty: 45, category: 'Music', color: '#23A094' },
            { id: 3, name: 'YouTube Premium', qty: 8, category: 'Video', color: '#faae2b' },
      ];

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* HEADER GUDANG NGOTAK */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative p-8 md:p-10 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col justify-center"
                  >
                        {/* Dekorasi Garis Kaku Background */}
                        <div className="absolute top-0 right-10 w-48 h-full bg-[#FF90E8] border-l-[4px] border-r-[4px] border-black opacity-40 transform skew-x-12 translate-x-10"></div>

                        <div className="relative z-10">
                              <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#faae2b] mb-3 transform rotate-1">
                                    Inventaris Toko 📦
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                                    Gudang <span className="text-[#FF90E8]" style={{ WebkitTextStroke: '2px black' }}>Stok Saya</span>
                              </h2>
                              <p className="font-bold uppercase tracking-widest text-xs mt-3 bg-[#FFFDF8] border-2 border-black px-3 py-1 inline-block shadow-[2px_2px_0px_#000]">
                                    Akun Premium Siap Jual Otomatis di Bot
                              </p>
                        </div>
                  </motion.div>

                  {/* GRID STOK BARANG */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {myStocks.map((stock, i) => (
                              <motion.div
                                    key={stock.id}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -6, x: -6, boxShadow: '8px 8px 0px #000' }}
                                    className="bg-white border-[4px] border-black p-6 shadow-[4px_4px_0px_#000] transition-all flex flex-col relative group"
                              >
                                    {/* Label Kategori */}
                                    <div
                                          className="absolute -top-4 -right-4 px-3 py-1 border-[3px] border-black font-black uppercase text-[10px] tracking-widest shadow-[2px_2px_0px_#000] transform rotate-3"
                                          style={{ backgroundColor: stock.color, color: stock.color === '#FF4545' || stock.color === '#23A094' ? '#FFF' : '#000' }}
                                    >
                                          {stock.category}
                                    </div>

                                    <h4 className="text-2xl font-black uppercase tracking-tight mt-2 mb-6 group-hover:text-[#23A094] transition-colors" style={{ WebkitTextStroke: '0.5px black' }}>
                                          {stock.name}
                                    </h4>

                                    <div className="flex justify-between items-end border-t-[4px] border-black pt-5 mt-auto">
                                          <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest bg-black text-white inline-block px-2 py-0.5 mb-1">
                                                      Sisa Stok
                                                </p>
                                                <p className="text-4xl font-black tracking-tighter">
                                                      {stock.qty} <span className="text-sm tracking-widest">Pcs</span>
                                                </p>
                                          </div>

                                          <motion.button
                                                whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                className="bg-[#FFFDF8] border-[3px] border-black px-5 py-3 font-black text-[10px] uppercase tracking-widest shadow-[2px_2px_0px_#000] hover:bg-[#faae2b] transition-colors flex items-center gap-2"
                                          >
                                                Detail <span>➔</span>
                                          </motion.button>
                                    </div>
                              </motion.div>
                        ))}
                  </div>

                  {/* SAMSUL AI WAREHOUSE ADVICE (COMIC POP ART) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="p-8 bg-[#23A094] border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col md:flex-row items-center gap-8 transform -rotate-1 transition-transform mt-6"
                  >
                        <div className="w-20 h-20 bg-white border-[4px] border-black flex-shrink-0 flex items-center justify-center text-5xl shadow-[4px_4px_0px_#000] transform rotate-6">🤖</div>
                        <div className="bg-white border-[4px] border-black p-5 shadow-[6px_6px_0px_#000] relative w-full md:w-auto">
                              {/* Comic Tail */}
                              <div className="absolute -left-4 top-6 w-6 h-6 bg-white border-b-[4px] border-l-[4px] border-black transform rotate-45 hidden md:block"></div>

                              <h5 className="text-black font-black text-sm uppercase tracking-widest mb-2 inline-block bg-[#faae2b] px-2 py-1 border-2 border-black">Samsul AI Reminder</h5>
                              <p className="text-sm font-bold uppercase leading-relaxed">
                                    "Woi Juragan! Stok <span className="bg-[#FF90E8] px-1 border-2 border-black">YouTube Premium</span> lu sisa 8 biji doang tuh! Ntar kalo ada yang borong pas malem, bot lu nolak orderan sayang banget cuannya. Mending kulakan lagi di menu <span className="text-[#23A094] font-black underline">Pasar Kulakan!</span>"
                              </p>
                        </div>
                  </motion.div>

            </div>
      );
}