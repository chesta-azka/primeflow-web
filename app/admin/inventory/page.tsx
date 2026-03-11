'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InventoryPage() {
      const [showModal, setShowModal] = useState(false);
      const [search, setSearch] = useState('');

      // Data Stok Global Agastra Store
      const [stocks, setStocks] = useState([
            { id: 1, product: 'Netflix UHD 1 Month', category: 'Streaming', price: 35000, qty: 150, status: 'Aman' },
            { id: 2, product: 'Spotify Premium 3 Month', category: 'Music', price: 15000, qty: 12, status: 'Nipis' },
            { id: 3, product: 'Canva Pro Lifetime', category: 'Design', price: 10000, qty: 0, status: 'Kosong' },
            { id: 4, product: 'YouTube Premium 1 Year', category: 'Streaming', price: 45000, qty: 85, status: 'Aman' },
      ]);

      const filteredStocks = stocks.filter(s => s.product.toLowerCase().includes(search.toLowerCase()));

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* TOP ACTION BAR */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="relative">
                              <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#23A094] mb-3 transform -rotate-2">
                                    Gudang Pusat 📦
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                                    Agastra <span className="text-[#faae2b]" style={{ WebkitTextStroke: '2px black' }}>Store</span>
                              </h2>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                              {/* Input Search Ngotak */}
                              <div className="relative group w-full sm:w-64 md:w-80">
                                    <input
                                          type="text"
                                          placeholder="Cari Produk..."
                                          value={search}
                                          onChange={(e) => setSearch(e.target.value)}
                                          className="w-full bg-[#FFFDF8] border-[3px] border-black p-3 outline-none focus:shadow-[4px_4px_0px_#FF90E8] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold text-black placeholder:text-gray-500"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-xl">🔍</span>
                              </div>

                              {/* Button Tambah Stok Bouncy */}
                              <motion.button
                                    onClick={() => setShowModal(true)}
                                    whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                    whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                    className="w-full sm:w-auto bg-[#faae2b] text-black border-[3px] border-black px-6 py-3 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all whitespace-nowrap"
                              >
                                    + Tambah Stok
                              </motion.button>
                        </div>
                  </div>

                  {/* INVENTORY GRID STATS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                              { title: 'Total Akun Ready', val: '247', span: 'Items', bg: '#23A094', color: '#FFF' },
                              { title: 'Potensi Omset', val: 'Rp 8.4M', span: '', bg: '#FFF', color: '#000' },
                              { title: 'Produk Kosong', val: '1', span: 'Category', bg: '#FF4545', color: '#FFF' },
                        ].map((stat, i) => (
                              <motion.div
                                    key={i}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                    className="p-6 border-[4px] border-black shadow-[4px_4px_0px_#000] transition-all relative overflow-hidden group"
                                    style={{ backgroundColor: stat.bg }}
                              >
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }}></div>
                                    <p className="relative z-10 text-[10px] font-black uppercase tracking-widest mb-2 bg-black text-white inline-block px-2 py-1">{stat.title}</p>
                                    <h4 className="relative z-10 text-4xl font-black uppercase tracking-tighter" style={{ color: stat.color }}>
                                          {stat.val} <span className="text-sm tracking-widest">{stat.span}</span>
                                    </h4>
                              </motion.div>
                        ))}
                  </div>

                  {/* STOCK TABLE (SPREADSHEET BRUTALISM) */}
                  <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] overflow-x-auto"
                  >
                        <table className="w-full text-left border-collapse min-w-[800px]">
                              <thead className="bg-[#FF90E8] border-b-[4px] border-black text-black text-[10px] uppercase font-black tracking-widest">
                                    <tr>
                                          <th className="p-5 border-r-[4px] border-black">Produk Agastra</th>
                                          <th className="p-5 border-r-[4px] border-black">Kategori</th>
                                          <th className="p-5 border-r-[4px] border-black">Harga Grosir</th>
                                          <th className="p-5 border-r-[4px] border-black text-center">Stok</th>
                                          <th className="p-5 border-r-[4px] border-black text-center">Status</th>
                                          <th className="p-5 text-center">Aksi</th>
                                    </tr>
                              </thead>
                              <tbody className="font-bold text-sm">
                                    {filteredStocks.map((item) => (
                                          <tr key={item.id} className="border-b-[3px] border-black hover:bg-[#FFFDF8] transition-colors group">
                                                <td className="p-5 border-r-[4px] border-black font-black text-lg tracking-tight uppercase group-hover:text-[#faae2b] transition-colors" style={{ WebkitTextStroke: '0.5px black' }}>
                                                      {item.product}
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black text-xs uppercase tracking-widest">{item.category}</td>
                                                <td className="p-5 border-r-[4px] border-black font-black text-lg">Rp {item.price.toLocaleString()}</td>
                                                <td className="p-5 border-r-[4px] border-black font-black text-center text-xl">{item.qty}</td>
                                                <td className="p-5 border-r-[4px] border-black text-center">
                                                      <span className={`px-3 py-1 border-[2px] border-black font-black uppercase text-[10px] tracking-widest shadow-[2px_2px_0px_#000] ${item.qty > 50 ? 'bg-[#23A094] text-white' :
                                                                  item.qty > 0 ? 'bg-[#faae2b] text-black' :
                                                                        'bg-[#FF4545] text-white'
                                                            }`}>
                                                            {item.status}
                                                      </span>
                                                </td>
                                                <td className="p-5 text-center">
                                                      <motion.button
                                                            whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                                                            whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                            className="bg-white border-[3px] border-black px-4 py-2 font-black text-[10px] uppercase tracking-widest shadow-[2px_2px_0px_#000] hover:bg-[#faae2b] transition-colors"
                                                      >
                                                            📝 Edit
                                                      </motion.button>
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </motion.div>

                  {/* SAMSUL AI WAREHOUSE NOTIF (COMIC STRIP) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="bg-white border-[4px] border-black p-8 shadow-[6px_6px_0px_#000] flex flex-col md:flex-row items-center gap-6 transform -rotate-1 transition-transform"
                  >
                        <div className="w-16 h-16 bg-[#faae2b] border-[3px] border-black flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] flex-shrink-0 transform rotate-6">🤖</div>
                        <p className="text-sm font-bold leading-relaxed uppercase">
                              "Boss Chesta, stok <span className="bg-[#23A094] text-white px-2 border-2 border-black">Spotify</span> sisa 12 tuh! Biasanya malem minggu para penyewa borong stok buat user mereka. Buruan restok lewat panel Agastra Store biar cuan lancar!"
                        </p>
                  </motion.div>

                  {/* MODAL TAMBAH STOK (NEOBRUTALISM POP-UP) */}
                  <AnimatePresence>
                        {showModal && (
                              <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
                                    <motion.div
                                          initial={{ opacity: 0 }}
                                          animate={{ opacity: 1 }}
                                          exit={{ opacity: 0 }}
                                          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                                          onClick={() => setShowModal(false)}
                                    ></motion.div>

                                    <motion.div
                                          initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                          animate={{ scale: 1, opacity: 1, y: 0 }}
                                          exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                          className="relative w-full max-w-lg bg-white border-[4px] border-black p-8 md:p-10 shadow-[12px_12px_0px_#000] transform -rotate-1"
                                    >
                                          <div className="absolute -top-5 -right-5 bg-[#faae2b] border-[3px] border-black p-2 shadow-[4px_4px_0px_#000] transform rotate-12">
                                                📦
                                          </div>

                                          <h3 className="text-3xl font-black uppercase mb-6 tracking-tight leading-none">
                                                Input Akun <br />
                                                <span className="bg-[#FF90E8] px-2 border-2 border-black inline-block mt-2">Massal</span>
                                          </h3>

                                          <div className="space-y-5">
                                                <div className="space-y-2">
                                                      <label className="text-[10px] font-black uppercase tracking-widest">Nama Produk / Varian</label>
                                                      <input type="text" placeholder="Contoh: Netflix 1 Bulan" className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold" />
                                                </div>

                                                <div className="space-y-2">
                                                      <label className="text-[10px] font-black uppercase tracking-widest">Data Akun</label>
                                                      <textarea placeholder="Paste Akun Di Sini (Format: email|pass)" rows={5} className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#FF90E8] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold resize-none"></textarea>
                                                </div>

                                                <div className="pt-4 flex flex-col gap-3">
                                                      <motion.button
                                                            whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                                            whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                            className="w-full bg-[#23A094] text-white border-[3px] border-black font-black py-4 uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all"
                                                      >
                                                            Simpan Ke Gudang 💾
                                                      </motion.button>
                                                      <button
                                                            onClick={() => setShowModal(false)}
                                                            className="w-full text-black font-black text-xs uppercase hover:underline decoration-[3px] underline-offset-4 mt-2"
                                                      >
                                                            Batal (Tutup)
                                                      </button>
                                                </div>
                                          </div>
                                    </motion.div>
                              </div>
                        )}
                  </AnimatePresence>

            </div>
      );
}