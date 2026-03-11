'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BroadcastPage() {
      const [target, setTarget] = useState('all-tenants');
      const [message, setMessage] = useState('');
      const [isSending, setIsSending] = useState(false);

      const handleSend = () => {
            if (!message) return alert("Woi Boss, pesannya masih kosong! Mau ngirim angin?");
            setIsSending(true);

            // Simulasi Pengiriman ke Mesin Golang
            setTimeout(() => {
                  alert(`🚀 PESAN TERKIRIM KE ${target.toUpperCase()}! Samsul AI sudah menyebarkan pesan Boss.`);
                  setIsSending(false);
                  setMessage('');
            }, 2000);
      };

      return (
            <div className="space-y-8 animate-in fade-in duration-700 font-sans text-black pb-10">

                  {/* HEADER TRANSMITTER (Gaya Pop Art) */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="relative p-10 bg-[#FF90E8] border-[4px] border-black shadow-[8px_8px_0px_#000] overflow-hidden"
                  >
                        {/* Dekorasi Background Header */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 border-[4px] border-black bg-white opacity-20 transform rotate-12"></div>
                        <div className="absolute bottom-[-20px] left-[20%] w-20 h-20 border-[4px] border-black bg-[#faae2b] opacity-50 transform -rotate-12 rounded-full"></div>

                        <div className="relative z-10">
                              <div className="inline-block bg-white border-[3px] border-black px-4 py-1 font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_#000] mb-4 transform -rotate-2">
                                    Pusat Komando 📡
                              </div>
                              <h2 className="text-5xl font-black uppercase tracking-tighter leading-none mb-2">
                                    Global <span className="text-white" style={{ WebkitTextStroke: '2px black' }}>Transmitter</span>
                              </h2>
                              <p className="font-bold uppercase tracking-widest text-sm bg-black text-white inline-block px-3 py-1 mt-2">
                                    Sebar Promo ke Ekosistem PrimeFlow
                              </p>
                        </div>
                  </motion.div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* INPUT AREA (Kiri - Lebar) */}
                        <div className="lg:col-span-2 space-y-6">
                              <motion.div
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 }}
                                    className="bg-white p-8 border-[4px] border-black shadow-[8px_8px_0px_#000]"
                              >
                                    <div className="space-y-8">

                                          {/* Select Target */}
                                          <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest ml-1">Target Audiens</label>
                                                <div className="relative group">
                                                      <select
                                                            value={target}
                                                            onChange={(e) => setTarget(e.target.value)}
                                                            className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold appearance-none cursor-pointer uppercase"
                                                      >
                                                            <option value="all-tenants">Seluruh Penyewa (Owners)</option>
                                                            <option value="all-users">Seluruh Pembeli (End Users)</option>
                                                            <option value="specific-package">Paket Tertentu (VIP)</option>
                                                      </select>
                                                      {/* Custom Arrow Arrow Dropdown */}
                                                      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none font-black text-xl">
                                                            ▼
                                                      </div>
                                                </div>
                                          </div>

                                          {/* Message Input */}
                                          <div className="space-y-2">
                                                <label className="text-xs font-black uppercase tracking-widest ml-1">Isi Pesan Broadcast</label>
                                                <textarea
                                                      rows={7}
                                                      value={message}
                                                      onChange={(e) => setMessage(e.target.value)}
                                                      placeholder="Woi Juragan! Stok Netflix lagi promo nih di Agastra Store, buruan sikat..."
                                                      className="w-full bg-[#FFFDF8] border-[3px] border-black p-5 outline-none focus:shadow-[4px_4px_0px_#faae2b] focus:-translate-y-1 focus:-translate-x-1 transition-all text-base font-bold placeholder:text-gray-400 placeholder:font-medium resize-none"
                                                />
                                          </div>

                                          {/* Action Button Bouncy */}
                                          <motion.button
                                                onClick={handleSend}
                                                disabled={isSending}
                                                whileHover={!isSending ? { y: -4, x: -4, boxShadow: '6px 6px 0px #000' } : {}}
                                                whileTap={!isSending ? { y: 2, x: 2, boxShadow: '0px 0px 0px #000' } : {}}
                                                className={`w-full py-5 border-[4px] border-black font-black uppercase tracking-widest text-lg transition-all ${isSending
                                                            ? 'bg-gray-300 text-gray-500 shadow-[4px_4px_0px_#000] cursor-not-allowed'
                                                            : 'bg-[#faae2b] text-black shadow-[6px_6px_0px_#000]'
                                                      }`}
                                          >
                                                {isSending ? 'Memproses Transmisi... ⏳' : 'KIRIM ROKET SEKARANG 🚀'}
                                          </motion.button>

                                    </div>
                              </motion.div>
                        </div>

                        {/* MONITORING & SAMSUL (Kanan) */}
                        <div className="space-y-8">

                              {/* Status Panel */}
                              <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-[#23A094] text-white border-[4px] border-black p-8 shadow-[6px_6px_0px_#000] text-center relative overflow-hidden"
                              >
                                    {/* Striped Background */}
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 10px)' }}></div>

                                    <h4 className="text-xs font-black uppercase tracking-widest mb-4 relative z-10 bg-black inline-block px-2 py-1">Live Monitor</h4>
                                    <div className="flex justify-center items-center gap-4 relative z-10">
                                          <div className="w-4 h-4 bg-[#faae2b] border-2 border-black rounded-full animate-ping"></div>
                                          <span className="text-2xl font-black uppercase tracking-tight" style={{ WebkitTextStroke: '1px black' }}>System Ready</span>
                                    </div>
                              </motion.div>

                              {/* Samsul AI Roasting (Comic Style) */}
                              <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    whileHover={{ scale: 1.02, rotate: -2 }}
                                    className="bg-white border-[4px] border-black p-8 shadow-[6px_6px_0px_#000] transform rotate-1 transition-transform"
                              >
                                    <div className="flex items-center gap-4 mb-4 border-b-[3px] border-black pb-4">
                                          <div className="w-12 h-12 bg-[#faae2b] border-[3px] border-black flex items-center justify-center text-2xl shadow-[2px_2px_0px_#000]">🤖</div>
                                          <span className="font-black text-sm uppercase tracking-widest bg-black text-white px-2 py-1">Samsul AI</span>
                                    </div>
                                    <p className="font-bold text-sm leading-relaxed">
                                          "Boss Chesta! Ingat trik *Marketing Langit*! Kalo mau jualan stok <span className="bg-[#FF90E8] px-1 border-2 border-black">Agastra Store</span>, mending *broadcast* jam 7 malem. Konversinya ngeri, pasti pada *checkout*!"
                                    </p>
                              </motion.div>

                              {/* Tips Card (Warning) */}
                              <motion.div
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-[#FFFDF8] border-[3px] border-black p-6 shadow-[4px_4px_0px_#000]"
                              >
                                    <p className="text-[10px] font-black uppercase tracking-widest text-black/70">
                                          ⚠️ Peringatan: Pesan yang dikirim nggak bisa di-unsend! Jangan typo biar wibawa Overlord tetap terjaga.
                                    </p>
                              </motion.div>

                        </div>
                  </div>
            </div>
      );
}