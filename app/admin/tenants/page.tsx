'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

// Data Dummy Dinamis (Nanti ini ditarik dari Database Golang Boss)
const initialTenants = [
      { id: 1, name: 'Agastra Store', owner: 'Agastra Ramadhan', package: 'D', status: 'Active', sales: 450, joinDate: '2026-03-01' },
      { id: 2, name: 'Samsul Bot', owner: 'Samsul Arifin', package: 'A', status: 'Suspended', sales: 12, joinDate: '2026-03-05' },
      { id: 3, name: 'Flow Premium', owner: 'Budi Setiawan', package: 'C', status: 'Active', sales: 120, joinDate: '2026-03-08' },
      { id: 4, name: 'Chesta Clone', owner: 'Azka Pratama', package: 'D', status: 'Active', sales: 890, joinDate: '2026-02-28' },
];

export default function TenantsPage() {
      const [search, setSearch] = useState('');
      const [tenants, setTenants] = useState(initialTenants);

      // Fungsi Dinamis: Filter Pencarian
      const filteredTenants = tenants.filter(t =>
            t.name.toLowerCase().includes(search.toLowerCase()) ||
            t.owner.toLowerCase().includes(search.toLowerCase())
      );

      return (
            <div className="space-y-8 font-sans text-black pb-10">

                  {/* HEADER & SEARCH (NGOTAK) */}
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="relative">
                              <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#faae2b] mb-3 transform rotate-1">
                                    Data Juragan 👥
                              </div>
                              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                                    Tenant <span className="text-[#FF90E8]" style={{ WebkitTextStroke: '2px black' }}>Database</span>
                              </h2>
                              <p className="font-bold uppercase tracking-widest text-xs mt-3 bg-white border-2 border-black px-3 py-1 inline-block shadow-[2px_2px_0px_#000]">
                                    Total: {tenants.length} Registered Sellers
                              </p>
                        </div>

                        {/* Search Bar Ngotak */}
                        <div className="relative w-full md:w-80 group">
                              <input
                                    type="text"
                                    placeholder="Cari Toko / Owner..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold text-black placeholder:text-gray-500"
                              />
                              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-black text-xl">🔍</span>
                        </div>
                  </div>

                  {/* TABLE DATA (SPREADSHEET BRUTALISM) */}
                  <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white border-[4px] border-black shadow-[8px_8px_0px_#000] overflow-x-auto"
                  >
                        <table className="w-full text-left border-collapse min-w-[900px]">
                              <thead className="bg-[#23A094] text-white border-b-[4px] border-black text-[10px] uppercase font-black tracking-widest">
                                    <tr>
                                          <th className="p-5 border-r-[4px] border-black">Tenant / Shop Name</th>
                                          <th className="p-5 border-r-[4px] border-black">Owner</th>
                                          <th className="p-5 border-r-[4px] border-black text-center">Package</th>
                                          <th className="p-5 border-r-[4px] border-black text-center">Total Sales</th>
                                          <th className="p-5 border-r-[4px] border-black text-center">Status</th>
                                          <th className="p-5 text-center">Actions</th>
                                    </tr>
                              </thead>
                              <tbody className="font-bold text-sm bg-white">
                                    {filteredTenants.length > 0 ? filteredTenants.map((tenant) => (
                                          <tr key={tenant.id} className="border-b-[3px] border-black hover:bg-[#faae2b] transition-colors group cursor-pointer">
                                                <td className="p-5 border-r-[4px] border-black">
                                                      <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 bg-white border-[3px] border-black flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_#000] transform group-hover:rotate-6 transition-transform">
                                                                  {tenant.name.charAt(0)}
                                                            </div>
                                                            <div>
                                                                  <p className="font-black text-lg uppercase tracking-tight leading-none mb-1 group-hover:text-black transition-colors" style={{ WebkitTextStroke: '0.5px black' }}>
                                                                        {tenant.name}
                                                                  </p>
                                                                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-600 group-hover:text-black">Joined: {tenant.joinDate}</p>
                                                            </div>
                                                      </div>
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black uppercase font-black tracking-tight">{tenant.owner}</td>
                                                <td className="p-5 border-r-[4px] border-black text-center">
                                                      <span className={`px-4 py-1 border-[2px] border-black font-black uppercase text-[10px] tracking-widest shadow-[2px_2px_0px_#000] ${tenant.package === 'D' ? 'bg-[#FF90E8] text-black' : 'bg-white text-black'
                                                            }`}>
                                                            PK- {tenant.package}
                                                      </span>
                                                </td>
                                                <td className="p-5 border-r-[4px] border-black font-black text-xl text-center">{tenant.sales} <span className="text-xs tracking-widest">Order</span></td>
                                                <td className="p-5 border-r-[4px] border-black text-center">
                                                      <div className="flex items-center justify-center gap-2">
                                                            <span className={`w-3 h-3 border-2 border-black rounded-full shadow-[1px_1px_0px_#000] ${tenant.status === 'Active' ? 'bg-[#23A094] animate-pulse' : 'bg-[#FF4545]'}`}></span>
                                                            <span className={`text-[10px] font-black uppercase tracking-widest bg-white border-2 border-black px-2 shadow-[2px_2px_0px_#000]`}>
                                                                  {tenant.status}
                                                            </span>
                                                      </div>
                                                </td>
                                                <td className="p-5 text-center">
                                                      <div className="flex justify-center gap-3">
                                                            <motion.button
                                                                  whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                                                                  whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                                  className="bg-white border-[3px] border-black px-4 py-2 font-black text-[10px] uppercase tracking-widest shadow-[2px_2px_0px_#000] hover:bg-[#faae2b] transition-colors"
                                                            >
                                                                  ⚙️ Edit
                                                            </motion.button>
                                                            <motion.button
                                                                  whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                                                                  whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                                  className="bg-[#FF4545] text-white border-[3px] border-black px-4 py-2 font-black text-[10px] uppercase tracking-widest shadow-[2px_2px_0px_#000] hover:bg-black transition-colors"
                                                            >
                                                                  🚫 Ban
                                                            </motion.button>
                                                      </div>
                                                </td>
                                          </tr>
                                    )) : (
                                          <tr>
                                                <td colSpan={6} className="p-20 text-center border-b-[3px] border-black bg-[#FFFDF8]">
                                                      <div className="inline-block border-[4px] border-black p-6 shadow-[8px_8px_0px_#faae2b] transform -rotate-1">
                                                            <p className="text-4xl mb-2">🤖</p>
                                                            <p className="font-black uppercase tracking-widest text-sm">Data tidak ditemukan, Boss... Samsul AI bingung cari di mana.</p>
                                                      </div>
                                                </td>
                                          </tr>
                                    )}
                              </tbody>
                        </table>
                  </motion.div>

                  {/* FOOTER INFO (Comic Strip Warning) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-8 bg-[#FFFDF8] border-[4px] border-black shadow-[6px_6px_0px_#000] transform -rotate-1 transition-transform"
                  >
                        <div className="w-14 h-14 bg-[#faae2b] border-[3px] border-black flex items-center justify-center text-3xl shadow-[4px_4px_0px_#000] flex-shrink-0 transform rotate-12">⚡</div>
                        <p className="text-sm font-bold leading-relaxed">
                              <span className="font-black uppercase tracking-widest bg-black text-white px-2 py-1 mr-2 inline-block shadow-[2px_2px_0px_#faae2b]">Tips Overlord:</span>
                              Jika status penyewa <span className="text-white bg-[#FF4545] px-1 border-2 border-black uppercase font-black">Suspended</span>, bot mereka otomatis terputus dari server Golang dalam 5 detik. Gunakan kekuasaan Boss dengan bijak!
                        </p>
                  </motion.div>
            </div>
      );
}