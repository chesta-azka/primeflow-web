'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BuyStockPage() {
      const [balance, setBalance] = useState(550000);

      const products = [
            { id: 1, name: 'Netflix UHD 1 Month', price: 25000, stock: 450, icon: '🎬', color: '#FF4545' },
            { id: 2, name: 'Spotify Individual 1 Month', price: 8500, stock: 1200, icon: '🎵', color: '#23A094' },
            { id: 3, name: 'Canva Pro 1 Year (Team)', price: 15000, stock: 88, icon: '🎨', color: '#faae2b' },
            { id: 4, name: 'YouTube Premium 1 Month', price: 12000, stock: 310, icon: '📹', color: '#FF4545' },
      ];

      const handleBuy = (name: string, price: number) => {
            const confirmBuy = confirm(`Bungkus ${name} seharga Rp ${price.toLocaleString()}?`);
            if (confirmBuy && balance >= price) {
                  setBalance(balance - price);
                  alert(`🎉 JOSS! Stok ${name} udah mendarat di 'Gudang Saya'. Saldo lu kepotong ya.`);
            } else if (balance < price) {
                  alert("❌ Woi! Saldo lu kurang. Jualan dulu sana atau top-up dulu!");
            }
      };

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* HEADER & SALDO (KOTAK NGOTAK) */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-8 border-[4px] border-black shadow-[8px_8px_0px_#000] gap-8 relative overflow-hidden"
                  >
                        {/* Dekorasi Aksen Striped */}
                        <div className="absolute top-0 right-0 w-32 h-full bg-[#faae2b] border-l-[4px] border-black opacity-30 transform skew-x-12 translate-x-10"></div>

                        <div className="relative z-10">
                              <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#FF90E8] mb-3 transform rotate-1">
                                    Grosir PrimeFlow 🛒
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                                    Pasar <span className="text-[#FF90E8]" style={{ WebkitTextStroke: '2px black' }}>Kulakan</span>
                              </h2>
                              <p className="font-bold uppercase tracking-widest text-xs mt-3 bg-[#FFFDF8] border-2 border-black px-3 py-1 inline-block">
                                    Pusat Stok APK Premium Terlengkap
                              </p>
                        </div>

                        {/* Kotak Saldo */}
                        <div className="bg-[#23A094] text-white border-[4px] border-black p-6 shadow-[6px_6px_0px_#000] relative z-10 transform -rotate-1 min-w-[200px]">
                              <p className="text-[10px] font-black uppercase tracking-widest bg-black inline-block px-2 py-1 mb-2">Saldo Belanja</p>
                              <p className="text-3xl font-black tracking-tight">Rp {balance.toLocaleString()}</p>
                        </div>
                  </motion.div>

                  {/* PRODUCT GRID (TIKET BELANJA NEOBRUTALISM) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((item, index) => (
                              <motion.div
                                    key={item.id}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ y: -6, x: -6, boxShadow: '8px 8px 0px #000' }}
                                    className="bg-white p-6 border-[4px] border-black shadow-[4px_4px_0px_#000] flex flex-col justify-between relative transition-all group"
                              >
                                    {/* Aksen Label Stok di Kanan Atas */}
                                    <div className="absolute -top-4 -right-4 bg-black text-white px-4 py-1 border-[3px] border-white shadow-[2px_2px_0px_#000] font-black text-[10px] uppercase tracking-widest transform rotate-3">
                                          Stok: {item.stock}
                                    </div>

                                    <div>
                                          <div className="flex items-center gap-4 mb-6">
                                                <div
                                                      className="w-16 h-16 border-[3px] border-black flex items-center justify-center text-4xl shadow-[2px_2px_0px_#000] transform group-hover:-rotate-6 transition-transform"
                                                      style={{ backgroundColor: item.color }}
                                                >
                                                      {item.icon}
                                                </div>
                                                <div>
                                                      <h4 className="text-xl font-black tracking-tight leading-tight uppercase group-hover:text-[#faae2b] transition-colors" style={{ WebkitTextStroke: '0.5px black' }}>{item.name}</h4>
                                                </div>
                                          </div>

                                          <p className="text-xs font-bold leading-relaxed mb-6 border-l-[3px] border-[#faae2b] pl-3">
                                                Akun Premium durasi penuh. Garansi 100% aman sentosa dari pusat.
                                          </p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-t-[4px] border-black pt-5 gap-4">
                                          <div>
                                                <p className="text-[10px] font-black uppercase tracking-widest bg-[#FFFDF8] border-2 border-black px-2 py-0.5 inline-block mb-1">Harga Grosir</p>
                                                <p className="text-2xl font-black tracking-tighter">Rp {item.price.toLocaleString()}</p>
                                          </div>
                                          <motion.button
                                                onClick={() => handleBuy(item.name, item.price)}
                                                whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                className="w-full sm:w-auto bg-[#faae2b] text-black font-black px-8 py-3 border-[3px] border-black shadow-[2px_2px_0px_#000] uppercase tracking-widest text-xs transition-all whitespace-nowrap"
                                          >
                                                Sikat! 🛍️
                                          </motion.button>
                                    </div>
                              </motion.div>
                        ))}
                  </div>

                  {/* SAMSUL SHOPPING TIPS (COMIC STYLE) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="p-8 bg-[#FF90E8] border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col md:flex-row items-center gap-8 transform -rotate-1 transition-transform"
                  >
                        <div className="w-20 h-20 bg-white border-[4px] border-black flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] transform rotate-6 flex-shrink-0">🤖</div>
                        <div className="bg-white border-[3px] border-black p-5 shadow-[4px_4px_0px_#000] relative w-full md:w-auto">
                              {/* Comic Bubble Tail */}
                              <div className="absolute -left-4 top-8 w-6 h-6 bg-white border-b-[4px] border-l-[4px] border-black transform rotate-45 hidden md:block"></div>
                              <p className="text-sm font-bold uppercase leading-relaxed">
                                    "Saran Samsul: Kalo beli <span className="bg-[#faae2b] px-1 border-2 border-black">Netflix UHD</span> mending langsung 10 biji Boss! Makin banyak lu nyetok, bot lu makin gacor nerima transferan pas lu lagi tidur!"
                              </p>
                        </div>
                  </motion.div>

            </div>
      );
}