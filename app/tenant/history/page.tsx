'use client';

import { motion } from 'framer-motion';

export default function HistoryPage() {
      const sales = [
            { id: 'TX-901', date: '11/03/2026 14:02', product: 'Netflix UHD 1 Bln', buyer: '0858-xxxx', profit: 'Rp 8.500', status: 'SUKSES' },
            { id: 'TX-902', date: '11/03/2026 13:45', product: 'Spotify Indiv', buyer: '0812-xxxx', profit: 'Rp 3.000', status: 'SUKSES' },
            { id: 'TX-903', date: '11/03/2026 11:20', product: 'Canva Pro 1 Thn', buyer: '0819-xxxx', profit: 'Rp 15.000', status: 'PENDING' },
            { id: 'TX-904', date: '11/03/2026 09:15', product: 'YouTube Premium', buyer: '0877-xxxx', profit: 'Rp 5.000', status: 'SUKSES' },
      ];

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* HEADER & RINGKASAN CUAN */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Header Title */}
                        <motion.div
                              initial={{ y: -20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              className="md:col-span-2 bg-white p-8 border-[4px] border-black shadow-[8px_8px_0px_#000] relative overflow-hidden flex flex-col justify-center"
                        >
                              {/* Aksen Striped di Background */}
                              <div className="absolute top-0 right-0 w-32 h-full bg-[#23A094] border-l-[4px] border-black opacity-30 transform skew-x-12 translate-x-10"></div>

                              <div className="relative z-10">
                                    <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#FF90E8] mb-3 transform -rotate-1">
                                          Laporan Keuangan 💸
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                                          Riwayat <span className="text-[#23A094]" style={{ WebkitTextStroke: '2px black' }}>Cuan</span> Bot
                                    </h2>
                              </div>
                        </motion.div>

                        {/* Ringkasan Profit Ngotak */}
                        <motion.div
                              initial={{ y: 20, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ delay: 0.1 }}
                              whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                              className="bg-[#faae2b] p-6 border-[4px] border-black shadow-[4px_4px_0px_#000] flex flex-col justify-center transition-all transform rotate-1"
                        >
                              <p className="text-[10px] font-black uppercase tracking-widest bg-white inline-block px-2 py-1 border-2 border-black mb-2 self-start">
                                    Profit Hari Ini
                              </p>
                              <h3 className="text-4xl font-black tracking-tight">Rp 31.500</h3>
                              <p className="text-xs font-bold uppercase mt-1">Dari {sales.length} Transaksi</p>
                        </motion.div>
                  </div>

                  {/* TABLE DATA (SPREADSHEET BRUTALISM) */}
                  <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] overflow-x-auto"
                  >
                        <table className="w-full text-left border-collapse min-w-[700px]">
                              <thead className="bg-[#23A094] text-white border-b-[4px] border-black text-xs uppercase font-black tracking-widest">
                                    <tr>
                                          <th className="p-5 border-r-[4px] border-black text-center">Trans ID</th>
                                          <th className="p-5 border-r-[4px] border-black">Waktu</th>
                                          <th className="p-5 border-r-[4px] border-black">Produk</th>
                                          <th className="p-5 border-r-[4px] border-black">Pembeli</th>
                                          <th className="p-5 border-r-[4px] border-black text-center">Profit Bersih</th>
                                          <th className="p-5 text-center">Status</th>
                                    </tr>
                              </thead>
                              <tbody className="font-bold text-sm bg-[#FFFDF8]">
                                    {sales.map((s, index) => (
                                          <tr key={s.id} className="border-b-[3px] border-black hover:bg-[#FF90E8] transition-colors group">
                                                <td className="p-5 border-r-[4px] border-black text-center font-black uppercase tracking-widest">
                                                      <span className="bg-white border-2 border-black px-2 py-1 shadow-[2px_2px_0px_#000]">
                                                            {s.id}
                                                      </span>
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black text-xs uppercase tracking-widest text-gray-700 group-hover:text-black">
                                                      {s.date}
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black font-black text-lg uppercase tracking-tight" style={{ WebkitTextStroke: '0.5px black' }}>
                                                      {s.product}
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black font-black">
                                                      {s.buyer}
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black text-center font-black text-xl text-[#23A094] group-hover:text-black transition-colors">
                                                      {s.profit}
                                                </td>
                                                <td className="p-5 text-center">
                                                      <span className={`px-3 py-1 border-[2px] border-black font-black uppercase text-[10px] tracking-widest shadow-[2px_2px_0px_#000] ${s.status === 'SUKSES' ? 'bg-[#faae2b] text-black' : 'bg-white text-black'
                                                            }`}>
                                                            {s.status}
                                                      </span>
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
                  </motion.div>

                  {/* SAMSUL AI MOTIVATION (COMIC POP ART) */}
                  <motion.div
                        whileHover={{ rotate: -1 }}
                        className="p-6 bg-white border-[4px] border-black shadow-[6px_6px_0px_#000] flex flex-col md:flex-row items-center gap-6 transform rotate-1 transition-transform"
                  >
                        <div className="w-16 h-16 bg-[#FF90E8] border-[3px] border-black flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] flex-shrink-0 transform -rotate-6">🤖</div>
                        <div className="relative w-full md:w-auto">
                              <p className="text-sm font-bold uppercase leading-relaxed border-l-[4px] border-[#faae2b] pl-4">
                                    "Wih mantap Boss! Tiap baris di tabel ini adalah bukti bot kita kerja keras. Pantau terus status <span className="bg-[#faae2b] px-1 border-2 border-black">PENDING</span>, kadang pembeli lupa klik konfirmasi bayar di WA!"
                              </p>
                        </div>
                  </motion.div>

            </div>
      );
}