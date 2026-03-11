'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function TenantDashboard() {
      const stats = [
            { label: 'Cuan Hari Ini', val: 'Rp 450.000', bg: '#faae2b', color: '#000' },
            { label: 'Order Masuk', val: '18 Order', bg: '#23A094', color: '#FFF' },
            { label: 'Sisa Stok Akun', val: '42 Item', bg: '#FFF', color: '#000' },
            { label: 'Saldo Kulakan', val: 'Rp 125.000', bg: '#FF90E8', color: '#000' },
      ];

      const recentOrders = [
            { id: '#ORD-001', customer: '0812-3456-xxxx', item: 'Netflix UHD 1 Bulan', total: 'Rp 35.000', status: 'Sukses' },
            { id: '#ORD-002', customer: '0857-9988-xxxx', item: 'Spotify Premium', total: 'Rp 15.000', status: 'Sukses' },
            { id: '#ORD-003', customer: '0822-1122-xxxx', item: 'Canva Pro 1 Tahun', total: 'Rp 20.000', status: 'Pending' },
            { id: '#ORD-004', customer: '0819-7766-xxxx', item: 'Netflix UHD 1 Bulan', total: 'Rp 35.000', status: 'Sukses' },
      ];

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* HERO SECTION (TOKO PENYEWA) */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative p-8 md:p-10 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden"
                  >
                        {/* Dekorasi Background Striped */}
                        <div className="absolute top-0 right-0 w-48 h-full opacity-20 transform skew-x-12 translate-x-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)' }}></div>

                        <div className="relative z-10">
                              <div className="inline-block bg-[#FF90E8] text-black px-3 py-1 font-black text-[10px] uppercase tracking-widest border-2 border-black shadow-[4px_4px_0px_#000] mb-4 transform -rotate-2">
                                    Paket D (Kingdom) 👑
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
                                    <span className="text-[#faae2b]" style={{ WebkitTextStroke: '2px black' }}>Agastra</span> Store
                              </h2>
                              <p className="font-bold uppercase tracking-widest text-xs mt-3 bg-black text-white px-3 py-1 inline-block shadow-[2px_2px_0px_#faae2b]">
                                    Link Toko: agastra.primeflow.id
                              </p>
                        </div>

                        {/* Status Bot */}
                        <motion.div
                              whileHover={{ scale: 1.05, rotate: 2 }}
                              className="bg-[#23A094] border-[4px] border-black p-6 shadow-[6px_6px_0px_#000] relative z-10 flex items-center gap-4"
                        >
                              <div className="w-12 h-12 bg-white border-[3px] border-black flex items-center justify-center text-2xl shadow-[2px_2px_0px_#000]">
                                    🤖
                              </div>
                              <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Status Mesin Bot</p>
                                    <div className="flex items-center gap-2 bg-black text-[#23A094] px-3 py-1 border-2 border-white">
                                          <span className="w-2 h-2 bg-[#23A094] animate-pulse"></span>
                                          <span className="font-black text-sm uppercase tracking-widest">ONLINE 24/7</span>
                                    </div>
                              </div>
                        </motion.div>
                  </motion.div>

                  {/* STATS GRID (KOTAK CUAN JURAGAN) */}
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
                                    <p className="relative z-10 text-[10px] font-black text-black uppercase tracking-widest mb-4 bg-white inline-block px-2 py-1 border-2 border-black">
                                          {stat.label}
                                    </p>
                                    <h3 className="relative z-10 text-3xl md:text-4xl font-black uppercase tracking-tighter" style={{ color: stat.color }}>
                                          {stat.val}
                                    </h3>
                                    {/* Dekorasi Pojok */}
                                    <div className="absolute -bottom-4 -right-4 text-6xl opacity-10 font-black transform -rotate-12 group-hover:scale-110 transition-transform">
                                          $
                                    </div>
                              </motion.div>
                        ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                        {/* TABLE ORDERAN MASUK (Kiri - Lebar) */}
                        <motion.div
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.3 }}
                              className="lg:col-span-2 bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col"
                        >
                              <div className="p-6 border-b-[4px] border-black bg-[#faae2b] flex justify-between items-center">
                                    <h3 className="font-black text-2xl tracking-tighter uppercase">Orderan Terbaru 🛒</h3>
                                    <Link href="/tenant/orders">
                                          <motion.button
                                                whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                className="bg-black text-white px-4 py-2 text-[10px] font-black uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_#FFF]"
                                          >
                                                Lihat Semua
                                          </motion.button>
                                    </Link>
                              </div>

                              <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse min-w-[600px]">
                                          <thead className="bg-[#FFFDF8] border-b-[4px] border-black text-xs uppercase font-black tracking-widest">
                                                <tr>
                                                      <th className="p-4 border-r-[4px] border-black">ID Order</th>
                                                      <th className="p-4 border-r-[4px] border-black">Pembeli (WA)</th>
                                                      <th className="p-4 border-r-[4px] border-black">Produk</th>
                                                      <th className="p-4 border-r-[4px] border-black">Total</th>
                                                      <th className="p-4 text-center">Status</th>
                                                </tr>
                                          </thead>
                                          <tbody className="font-bold text-sm">
                                                {recentOrders.map((order, i) => (
                                                      <tr key={i} className="border-b-[3px] border-black hover:bg-[#23A094] hover:text-white transition-colors cursor-pointer group">
                                                            <td className="p-4 border-r-[4px] border-black font-black uppercase">{order.id}</td>
                                                            <td className="p-4 border-r-[4px] border-black">{order.customer}</td>
                                                            <td className="p-4 border-r-[4px] border-black">{order.item}</td>
                                                            <td className="p-4 border-r-[4px] border-black font-black">{order.total}</td>
                                                            <td className="p-4 text-center">
                                                                  <span className={`px-3 py-1 border-[2px] border-black text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0px_#000] ${order.status === 'Sukses' ? 'bg-[#faae2b] text-black group-hover:bg-white' : 'bg-white text-black'
                                                                        }`}>
                                                                        {order.status}
                                                                  </span>
                                                            </td>
                                                      </tr>
                                                ))}
                                          </tbody>
                                    </table>
                              </div>
                        </motion.div>

                        {/* KANAN: QUICK ACTIONS & SAMSUL AI */}
                        <div className="space-y-8 flex flex-col">

                              {/* QUICK ACTIONS (TOMBOL JALAN PINTAS) */}
                              <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-[#FFFDF8] border-[4px] border-black shadow-[8px_8px_0px_#000] p-6 flex flex-col gap-4"
                              >
                                    <h3 className="font-black text-xl tracking-tighter uppercase mb-2">Aksi Cepat ⚡</h3>

                                    <Link href="/tenant/buy-stock" className="w-full">
                                          <motion.button
                                                whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                className="w-full bg-[#faae2b] text-black border-[3px] border-black py-4 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_#000] flex items-center justify-between px-6"
                                          >
                                                <span>🛒 Kulakan Stok</span>
                                                <span className="text-xl">➔</span>
                                          </motion.button>
                                    </Link>

                                    <Link href="/tenant/mystock" className="w-full">
                                          <motion.button
                                                whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                className="w-full bg-[#FF90E8] text-black border-[3px] border-black py-4 font-black uppercase tracking-widest text-xs shadow-[4px_4px_0px_#000] flex items-center justify-between px-6"
                                          >
                                                <span>📦 Cek Gudang Saya</span>
                                                <span className="text-xl">➔</span>
                                          </motion.button>
                                    </Link>
                              </motion.div>

                              {/* SAMSUL AI ADVICE (COMIC POP ART) */}
                              <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                    whileHover={{ rotate: -2, scale: 1.02 }}
                                    className="bg-[#23A094] border-[4px] border-black p-6 shadow-[8px_8px_0px_#000] transform rotate-1 transition-all flex-1"
                              >
                                    <div className="w-14 h-14 bg-white border-[3px] border-black flex-shrink-0 flex items-center justify-center text-3xl shadow-[4px_4px_0px_#000] mb-4 transform -rotate-6">🤖</div>
                                    <div>
                                          <h4 className="text-white font-black text-sm uppercase tracking-widest mb-2" style={{ WebkitTextStroke: '1px black' }}>Samsul Bot System</h4>
                                          <div className="bg-white border-[3px] border-black p-4 shadow-[4px_4px_0px_#000] relative">
                                                {/* Tail buat balon komik */}
                                                <div className="absolute -top-3 left-4 w-4 h-4 bg-white border-t-[3px] border-l-[3px] border-black transform rotate-45"></div>
                                                <p className="text-xs font-bold leading-relaxed uppercase">
                                                      "Woi Juragan! Orderan <span className="text-[#23A094] font-black">Netflix UHD</span> lu lagi deres nih. Jangan sampe pembeli nunggu lama gara-gara stok abis. Mending lu klik tombol <span className="bg-[#faae2b] px-1 border border-black">Kulakan Stok</span> sekarang juga sebelum keduluan tenant lain!"
                                                </p>
                                          </div>
                                    </div>
                              </motion.div>

                        </div>
                  </div>
            </div>
      );
}