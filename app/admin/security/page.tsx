'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SecurityPage() {
      const [shieldActive, setShieldActive] = useState(true);
      const [intensity, setIntensity] = useState(75);

      const firewallLogs = [
            { ip: '192.168.12.xx', reason: 'Brute Force Attempt', time: '2 Mins Ago' },
            { ip: '103.44.21.xx', reason: 'Spam Injection', time: '1 Hour Ago' },
            { ip: '112.12.90.xx', reason: 'Suspicious Webhook', time: '3 Hours Ago' },
      ];

      return (
            <div className="space-y-10 font-sans text-black pb-10">

                  {/* SECURITY STATUS HEADER (BIG TOGGLE) */}
                  <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className={`relative p-8 border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col md:flex-row justify-between items-start md:items-center gap-8 transition-colors duration-500 ${shieldActive ? 'bg-white' : 'bg-[#FF4545]'}`}
                  >
                        <div className="flex items-center gap-6 z-10">
                              <motion.div
                                    animate={{ rotate: shieldActive ? [0, -10, 10, 0] : 0 }}
                                    transition={{ repeat: shieldActive ? Infinity : 0, duration: 2 }}
                                    className={`w-20 h-20 border-[4px] border-black flex items-center justify-center text-4xl shadow-[4px_4px_0px_#000] ${shieldActive ? 'bg-[#23A094]' : 'bg-white'}`}
                              >
                                    {shieldActive ? '🛡️' : '⚠️'}
                              </motion.div>
                              <div>
                                    <div className="inline-block bg-black text-white px-3 py-1 font-black text-[10px] uppercase tracking-widest shadow-[4px_4px_0px_#faae2b] mb-2 transform -rotate-1">
                                          Firewall System
                                    </div>
                                    <h2 className="text-4xl font-black uppercase tracking-tighter leading-none">
                                          PrimeFlow <span className={shieldActive ? 'text-[#23A094]' : 'text-white'} style={{ WebkitTextStroke: shieldActive ? '1px black' : '2px black' }}>Shield</span>
                                    </h2>
                                    <p className="font-bold uppercase tracking-widest text-xs mt-2 bg-white border-2 border-black px-3 py-1 inline-block shadow-[2px_2px_0px_#000]">
                                          Status: {shieldActive ? '🟢 SYSTEM SECURED' : '🔴 SYSTEM VULNERABLE'}
                                    </p>
                              </div>
                        </div>

                        <motion.button
                              onClick={() => setShieldActive(!shieldActive)}
                              whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                              whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                              className={`px-8 py-5 border-[4px] border-black font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all z-10 ${shieldActive ? 'bg-[#FF4545] text-white' : 'bg-[#23A094] text-white'}`}
                        >
                              {shieldActive ? 'Matikan Shield ❌' : 'Aktifkan Shield 🛡️'}
                        </motion.button>

                        {/* Background Warning Stripes if inactive */}
                        {!shieldActive && (
                              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 10px, transparent 10px, transparent 20px)' }}></div>
                        )}
                  </motion.div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                        {/* ANTI-BAN ALGORITHM SETTINGS (SLIDER NGOTAK) */}
                        <motion.div
                              initial={{ x: -20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.2 }}
                              className="bg-[#FFFDF8] p-8 border-[4px] border-black shadow-[8px_8px_0px_#000] space-y-8 flex flex-col"
                        >
                              <div className="border-b-[4px] border-black pb-4">
                                    <h3 className="text-3xl font-black uppercase tracking-tight flex items-center gap-3">
                                          <span className="bg-[#faae2b] text-black px-2 border-[3px] border-black shadow-[2px_2px_0px_#000] transform rotate-3">01</span>
                                          Rotasi Anti-Ban
                                    </h3>
                              </div>

                              <div className="space-y-6 flex-1">
                                    <div className="flex justify-between items-end">
                                          <p className="text-xs font-black uppercase tracking-widest bg-black text-white px-2 py-1">Intensitas Algoritma</p>
                                          <div className="bg-[#FF90E8] border-[3px] border-black px-4 py-2 font-black text-2xl shadow-[4px_4px_0px_#000] transform -rotate-2">
                                                {intensity}%
                                          </div>
                                    </div>

                                    {/* Custom Brutalist Range Input */}
                                    <div className="relative pt-4 pb-2">
                                          <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={intensity}
                                                onChange={(e) => setIntensity(parseInt(e.target.value))}
                                                className="w-full h-4 bg-white border-[3px] border-black rounded-none appearance-none cursor-pointer accent-[#faae2b] shadow-[2px_2px_0px_#000]"
                                          />
                                    </div>

                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                          <span className="bg-white border-2 border-black px-2 py-1">Santai (Safe Mode)</span>
                                          <span className="bg-[#FF4545] text-white border-2 border-black px-2 py-1">Gila-gilaan (Hyper)</span>
                                    </div>
                              </div>

                              <div className="p-5 bg-white border-[3px] border-black shadow-[4px_4px_0px_#000] mt-auto">
                                    <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                                          ⚠️ <span className="bg-[#faae2b] px-1 border border-black mr-1">INFO:</span> Algoritma akan mengatur bot penyewa untuk saling berinteraksi (Inter-Chat) guna menaikkan reputasi nomor WA di mata provider.
                                    </p>
                              </div>
                        </motion.div>

                        {/* IP BLACKLIST & BLOCKER (TABEL NGOTAK) */}
                        <motion.div
                              initial={{ x: 20, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ delay: 0.3 }}
                              className="bg-white p-8 border-[4px] border-black shadow-[8px_8px_0px_#000] space-y-6 flex flex-col"
                        >
                              <div className="border-b-[4px] border-black pb-4">
                                    <h3 className="text-3xl font-black uppercase tracking-tight flex items-center gap-3">
                                          <span className="bg-[#FF4545] text-white px-2 border-[3px] border-black shadow-[2px_2px_0px_#000] transform -rotate-3">02</span>
                                          Firewall Logs
                                    </h3>
                              </div>

                              <div className="space-y-4 flex-1">
                                    {firewallLogs.map((log, i) => (
                                          <motion.div
                                                key={i}
                                                whileHover={{ x: 4, y: -2, boxShadow: '4px 4px 0px #000' }}
                                                className="bg-[#FFFDF8] p-4 border-[3px] border-black flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 transition-all"
                                          >
                                                <div className="flex items-center gap-4">
                                                      <div className="w-8 h-8 bg-black flex items-center justify-center shadow-[2px_2px_0px_#FF4545]">
                                                            <div className="w-3 h-3 bg-[#FF4545] border-2 border-black animate-pulse"></div>
                                                      </div>
                                                      <div>
                                                            <p className="text-sm font-black tracking-widest uppercase bg-[#faae2b] px-2 py-0.5 inline-block border-2 border-black mb-1">{log.ip}</p>
                                                            <p className="text-[10px] uppercase font-bold">{log.reason}</p>
                                                      </div>
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-widest border-b-2 border-black sm:border-none pb-1 sm:pb-0">{log.time}</span>
                                          </motion.div>
                                    ))}
                              </div>

                              <motion.button
                                    whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                    whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                    className="w-full bg-black text-[#faae2b] font-black py-4 border-[3px] border-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_#FF4545] hover:bg-white hover:text-black transition-colors mt-auto"
                              >
                                    BERSIHKAN LOG KEAMANAN 🗑️
                              </motion.button>
                        </motion.div>

                  </div>

                  {/* SAMSUL SECURITY RADAR (COMIC POP ART) */}
                  <motion.div
                        whileHover={{ rotate: 1 }}
                        className="p-8 bg-[#23A094] border-[4px] border-black shadow-[8px_8px_0px_#000] flex flex-col md:flex-row items-center gap-8 relative overflow-hidden transform -rotate-1 transition-transform"
                  >
                        {/* Dekorasi Aksen Komik */}
                        <div className="absolute top-[-20px] right-10 text-6xl opacity-20 transform rotate-12">💥</div>

                        <div className="w-20 h-20 bg-[#faae2b] border-[4px] border-black flex-shrink-0 flex items-center justify-center text-5xl shadow-[4px_4px_0px_#000] transform rotate-6">🤖</div>
                        <div className="bg-white border-[4px] border-black p-5 shadow-[6px_6px_0px_#000] relative w-full md:w-auto">
                              {/* Comic Tail */}
                              <div className="absolute -left-4 top-6 w-6 h-6 bg-white border-b-[4px] border-l-[4px] border-black transform rotate-45 hidden md:block"></div>

                              <h5 className="text-black font-black text-sm uppercase tracking-widest mb-2 inline-block bg-[#FF90E8] px-2 py-1 border-2 border-black">Samsul Security AI</h5>
                              <p className="text-sm font-bold uppercase leading-relaxed">
                                    "Boss Chesta, aman! Tadi ada yang nyoba nge-spam API kita dari IP luar negeri, tapi udah Samsul blokir masuk kandang (Blacklist). Sistem anti-ban juga lagi jalan stabil di <span className="bg-[#faae2b] px-1 border-2 border-black">{intensity}%</span>. Lanjut ngopi Boss!"
                              </p>
                        </div>
                  </motion.div>

            </div>
      );
}