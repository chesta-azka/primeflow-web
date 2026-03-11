'use client';

import { motion } from 'framer-motion';

export default function AdminDashboard() {
      const stats = [
            { label: 'Penyewa Aktif', val: '128', color: '#23A094', bg: '#FFF' },
            { label: 'Total Order', val: '4,209', color: '#000', bg: '#FF90E8' },
            { label: 'Cuan Hari Ini', val: 'Rp 1.2M', color: '#000', bg: '#faae2b' },
            { label: 'Bot Suspend', val: '12', color: '#FFF', bg: '#FF4545' },
      ];

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* HERO SECTION (SANG OVERLORD) */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative p-10 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
                  >
                        {/* Dekorasi Background */}
                        <div className="absolute top-0 right-0 w-32 h-full border-l-[4px] border-black bg-[#faae2b] opacity-20 transform skew-x-12 translate-x-10"></div>

                        <div className="relative z-10">
                              <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#faae2b] mb-4 transform -rotate-2">
                                    Pusat Komando PrimeFlow 👑
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
                                    HELLO, <span className="text-[#faae2b]" style={{ WebkitTextStroke: '2px black' }}>OVERLORD</span> CHESTA.
                              </h2>
                              <p className="font-bold uppercase tracking-widest text-xs mt-4 max-w-xl border-l-[4px] border-[#FF90E8] pl-4">
                                    Semua bot penyewa berjalan lancar di atas mesin Golang. Monitor cuan harian Anda dan pastikan Agastra Store mendominasi pasar!
                              </p>
                        </div>

                        <div className="relative z-10 flex-shrink-0">
                              <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                                    className="w-24 h-24 bg-[#FF90E8] border-[4px] border-black rounded-full flex items-center justify-center font-black text-4xl shadow-[4px_4px_0px_#000]"
                              >
                                    👁️
                              </motion.div>
                        </div>
                  </motion.div>

                  {/* STATS GRID (KOTAK-KOTAK CUAN) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, i) => (
                              <motion.div
                                    key={i}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -6, x: -6, boxShadow: '8px 8px 0px #000' }}
                                    className="border-[4px] border-black p-6 shadow-[4px_4px_0px_#000] transition-all relative overflow-hidden group"
                                    style={{ backgroundColor: stat.bg }}
                              >
                                    {/* Aksen Striped pas di-hover */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }}></div>

                                    <p className="relative z-10 text-[10px] font-black text-black uppercase tracking-widest mb-4 bg-white/80 inline-block px-2 py-1 border-2 border-black">
                                          {stat.label}
                                    </p>
                                    <h3 className="relative z-10 text-4xl font-black uppercase tracking-tighter" style={{ color: stat.color }}>
                                          {stat.val}
                                    </h3>
                              </motion.div>
                        ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                        {/* TABLE TRANSAKSI TERBARU (Kiri - Lebar) */}
                        <motion.div
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.3 }}
                              className="lg:col-span-2 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col"
                        >
                              <div className="p-6 border-b-[4px] border-black bg-[#faae2b] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <h3 className="font-black text-2xl tracking-tighter uppercase">Activity Feed</h3>
                                    <span className="text-[10px] text-white bg-black font-black px-4 py-2 border-2 border-white shadow-[2px_2px_0px_#000] uppercase tracking-widest flex items-center gap-2">
                                          <span className="w-2 h-2 bg-[#FF4545] rounded-full animate-pulse"></span> LIVE MONITOR
                                    </span>
                              </div>

                              <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                          <thead className="bg-[#FFFDF8] border-b-[4px] border-black text-xs uppercase font-black tracking-widest">
                                                <tr>
                                                      <th className="p-4 border-r-[4px] border-black text-center">Waktu</th>
                                                      <th className="p-4 border-r-[4px] border-black">Nama Tenant</th>
                                                      <th className="p-4 border-r-[4px] border-black">Produk Terjual</th>
                                                      <th className="p-4 text-center">Fee Boss</th>
                                                </tr>
                                          </thead>
                                          <tbody className="font-bold text-sm">
                                                {[
                                                      { time: '12:45', name: 'Agastra Premium', item: 'Netflix UHD 1 Bln', fee: '+Rp 1.500' },
                                                      { time: '12:41', name: 'Zeka Store', item: 'Spotify Individual', fee: '+Rp 1.500' },
                                                      { time: '12:30', name: 'Cienzi Apps', item: 'Canva Pro 1 Thn', fee: '+Rp 1.500' },
                                                ].map((row, i) => (
                                                      <tr key={i} className="border-b-[2px] border-black hover:bg-[#FF90E8] transition-colors cursor-pointer group">
                                                            <td className="p-4 border-r-[4px] border-black font-black text-center">{row.time}</td>
                                                            <td className="p-4 border-r-[4px] border-black uppercase">{row.name}</td>
                                                            <td className="p-4 border-r-[4px] border-black">{row.item}</td>
                                                            <td className="p-4 text-center font-black text-[#23A094] group-hover:text-black transition-colors">{row.fee}</td>
                                                      </tr>
                                                ))}
                                          </tbody>
                                    </table>
                              </div>
                        </motion.div>

                        {/* SAMSUL AI ADVICE (Kanan - Komik Pop Art) */}
                        <motion.div
                              initial={{ x: 20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.4 }}
                              whileHover={{ rotate: 2, scale: 1.02 }}
                              className="bg-[#23A094] border-[4px] border-black p-8 shadow-[8px_8px_0px_#000] transform -rotate-1 transition-all h-fit"
                        >
                              <div className="w-16 h-16 bg-white border-[4px] border-black flex-shrink-0 flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] mb-6 transform -rotate-6">🤖</div>
                              <div>
                                    <h4 className="text-white font-black text-lg uppercase tracking-widest mb-2" style={{ WebkitTextStroke: '1px black' }}>Samsul AI Report</h4>
                                    <div className="bg-white border-[3px] border-black p-4 shadow-[4px_4px_0px_#000] relative">
                                          {/* Tail buat balon komik */}
                                          <div className="absolute -top-3 left-4 w-4 h-4 bg-white border-t-[3px] border-l-[3px] border-black transform rotate-45"></div>
                                          <p className="text-sm font-bold leading-relaxed uppercase">
                                                "Boss Chesta! Grafik jualan Netflix di PrimeFlow lagi gila-gilaan. Mending Boss push stok sekarang sebelum para penyewa kehabisan jatah belanja!"
                                          </p>
                                    </div>
                              </div>
                        </motion.div>

                  </div>
            </div>
      );
}