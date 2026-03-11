'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LoginPage() {
      const [showPass, setShowPass] = useState(false);

      return (
            <div className="min-h-screen bg-[#FFFDF8] text-black selection:bg-[#faae2b] selection:text-black font-sans flex items-center justify-center p-6 relative overflow-hidden"
                  style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}>

                  {/* BACKGROUND DYNAMIC DECORATIONS (Floating Boxes) */}
                  <motion.div
                        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute top-20 left-10 md:left-32 w-16 h-16 bg-[#FF90E8] border-[3px] border-black shadow-[4px_4px_0px_#000] hidden sm:block"
                  />
                  <motion.div
                        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute bottom-20 right-10 md:right-32 w-24 h-24 bg-[#23A094] border-[3px] border-black shadow-[6px_6px_0px_#000] hidden sm:block"
                  />
                  <motion.div
                        animate={{ x: [0, 15, 0], rotate: [45, 45, 45] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="absolute top-1/4 right-20 w-12 h-12 bg-[#faae2b] border-[3px] border-black shadow-[4px_4px_0px_#000] hidden lg:block"
                  />

                  <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 15 }}
                        className="w-full max-w-md z-10"
                  >
                        {/* LOGO HEADER */}
                        <div className="text-center mb-8">
                              <Link href="/" className="inline-flex items-center gap-2 group">
                                    <motion.div
                                          whileHover={{ rotate: 15 }}
                                          className="w-12 h-12 bg-[#faae2b] border-[3px] border-black flex items-center justify-center font-black text-2xl shadow-[4px_4px_0px_#000] group-hover:shadow-[6px_6px_0px_#000] transition-all"
                                    >
                                          P
                                    </motion.div>
                                    <div className="text-left">
                                          <h1 className="text-3xl font-black uppercase tracking-tight leading-none">
                                                Prime<span className="text-[#faae2b]" style={{ WebkitTextStroke: '1px black' }}>Flow</span>
                                          </h1>
                                          <p className="text-[10px] font-black uppercase tracking-widest bg-black text-white px-2 py-1 mt-1 inline-block">Portal Juragan</p>
                                    </div>
                              </Link>
                        </div>

                        {/* LOGIN CARD (NGOTAK) */}
                        <div className="bg-white border-[4px] border-black p-8 shadow-[8px_8px_0px_#000] relative">

                              <h2 className="text-2xl font-black uppercase mb-6 tracking-tight bg-[#faae2b] inline-block px-3 py-1 border-2 border-black shadow-[2px_2px_0px_#000] transform -rotate-1">
                                    Masuk Sistem ⚡
                              </h2>

                              <form className="space-y-6">
                                    {/* Input Username */}
                                    <div className="space-y-2">
                                          <label className="text-xs font-black uppercase tracking-widest ml-1">No. WhatsApp / Username</label>
                                          <div className="relative group">
                                                <input
                                                      type="text"
                                                      placeholder="08xxxxxxxxxx"
                                                      className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#23A094] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold text-black placeholder:text-gray-400 placeholder:font-medium"
                                                />
                                          </div>
                                    </div>

                                    {/* Input Password */}
                                    <div className="space-y-2">
                                          <div className="flex justify-between items-center px-1">
                                                <label className="text-xs font-black uppercase tracking-widest">Password</label>
                                                <button
                                                      type="button"
                                                      onClick={() => setShowPass(!showPass)}
                                                      className="text-[10px] font-black uppercase tracking-widest text-[#faae2b] hover:text-black transition-colors"
                                                      style={{ WebkitTextStroke: '0.5px black' }}
                                                >
                                                      {showPass ? 'Tutup 🙈' : 'Intip 👁️'}
                                                </button>
                                          </div>
                                          <div className="relative">
                                                <input
                                                      type={showPass ? 'text' : 'password'}
                                                      placeholder="••••••••"
                                                      className="w-full bg-[#FFFDF8] border-[3px] border-black p-4 outline-none focus:shadow-[4px_4px_0px_#FF90E8] focus:-translate-y-1 focus:-translate-x-1 transition-all text-sm font-bold text-black placeholder:text-gray-400"
                                                />
                                          </div>
                                    </div>

                                    {/* Remember & Forgot */}
                                    <div className="flex justify-between items-center pt-2">
                                          <label className="flex items-center gap-2 cursor-pointer group">
                                                <div className="relative flex items-center">
                                                      <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-black bg-white checked:bg-[#faae2b] transition-colors cursor-pointer" />
                                                      <span className="absolute text-black opacity-0 peer-checked:opacity-100 font-black text-sm left-[3px] pointer-events-none">✓</span>
                                                </div>
                                                <span className="text-xs font-black uppercase tracking-widest group-hover:underline decoration-2 underline-offset-4">Ingat Saya</span>
                                          </label>
                                          <a href="#" className="text-xs font-black uppercase tracking-widest hover:text-[#FF90E8] transition-colors" style={{ WebkitTextStroke: '0.5px black' }}>Lupa Sandi?</a>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="pt-6 space-y-4">
                                          <motion.button
                                                whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                type="button"
                                                className="w-full bg-[#faae2b] text-black border-[3px] border-black py-4 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all"
                                          >
                                                Gas Masuk! 🚀
                                          </motion.button>

                                          <Link href="/auth/register" className="block">
                                                <motion.button
                                                      whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #000' }}
                                                      whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                                                      type="button"
                                                      className="w-full bg-white text-black border-[3px] border-black py-4 font-black uppercase tracking-widest text-sm shadow-[4px_4px_0px_#000] transition-all"
                                                >
                                                      Belum Punya Akun?
                                                </motion.button>
                                          </Link>
                                    </div>
                              </form>
                        </div>

                        {/* SAMSUL QUOTE FOOTER (Comic Strip Style) */}
                        <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.5 }}
                              className="mt-8 bg-[#FFFDF8] border-2 border-black p-4 flex items-center gap-4 shadow-[4px_4px_0px_#000] transform rotate-1"
                        >
                              <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center text-xl flex-shrink-0">🤖</div>
                              <p className="text-xs font-bold leading-relaxed">
                                    "Sandi jangan pake 123456 ya Boss! Kalo sampe kebobolan, ntar <span className="bg-[#faae2b] px-1 border border-black">stok Agastra</span> lu diabisin hacker."
                              </p>
                        </motion.div>
                  </motion.div>
            </div>
      );
}