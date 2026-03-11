'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    // Background Grid Pattern (Ukuran dikecilin biar rapi)
    <div className="min-h-screen bg-[#FFFDF8] text-black selection:bg-[#faae2b] selection:text-black font-sans overflow-x-hidden"
      style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '24px 24px' }}>

      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-[#FFFDF8] border-b-[3px] border-black">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 10 }}
              className="w-8 h-8 bg-[#faae2b] border-2 border-black flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_#000]"
            >
              P
            </motion.div>
            <h1 className="text-xl font-black tracking-tight uppercase">
              Prime<span className="text-[#faae2b]" style={{ WebkitTextStroke: '0.5px black' }}>Flow</span>
            </h1>
          </Link>

          <div className="hidden md:flex items-center gap-6 font-bold text-xs uppercase tracking-widest">
            <a href="#features" className="hover:underline decoration-2 underline-offset-4 decoration-[#faae2b] transition-all">Fitur</a>
            <a href="#pricing" className="hover:underline decoration-2 underline-offset-4 decoration-[#faae2b] transition-all">Paket</a>
            <Link href="/auth/login" className="hover:text-[#faae2b] transition-colors">Masuk</Link>

            {/* Tombol Ngotak */}
            <Link href="/auth/register">
              <motion.button
                whileHover={{ y: -2, x: -2, boxShadow: '4px 4px 0px #000' }}
                whileTap={{ y: 2, x: 2, boxShadow: '0px 0px 0px #000' }}
                className="bg-[#faae2b] text-black border-2 border-black px-6 py-2 font-black uppercase tracking-widest shadow-[2px_2px_0px_#000] transition-all duration-200"
              >
                Mulai Jualan
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-16 z-10 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
          >
            <div className="inline-block bg-white border-2 border-black px-4 py-1 font-black text-[10px] uppercase tracking-widest shadow-[2px_2px_0px_#000] mb-6">
              🔥 SaaS Auto Order V.600
            </div>

            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6 tracking-tight uppercase">
              Bangun Kerajaan <br />
              <span className="inline-block bg-[#faae2b] px-3 py-1 mt-1 border-[3px] border-black shadow-[4px_4px_0px_#000] transform -rotate-1">
                Bot Otomatis
              </span>
            </h2>

            <p className="text-base md:text-lg font-bold mb-8 max-w-2xl mx-auto leading-relaxed border-b-[3px] border-black pb-6">
              Solusi anti-ribet buat Juragan APK Premium. Kelola stok, terima pembayaran QRIS, dan kirim akun ke pembeli 24/7. <span className="bg-[#FF90E8] px-1 border-2 border-black">Tidur tenang, cuan jalan!</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <motion.button
                  whileHover={{ y: -3, x: -3, boxShadow: '6px 6px 0px #000' }}
                  whileTap={{ y: 3, x: 3, boxShadow: '0px 0px 0px #000' }}
                  className="w-full sm:w-auto bg-[#faae2b] text-black border-[3px] border-black px-8 py-3 font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_#000] transition-all"
                >
                  Daftar Sekarang 🚀
                </motion.button>
              </Link>
              <a href="#pricing">
                <motion.button
                  whileHover={{ y: -3, x: -3, boxShadow: '6px 6px 0px #000' }}
                  whileTap={{ y: 3, x: 3, boxShadow: '0px 0px 0px #000' }}
                  className="w-full sm:w-auto bg-white text-black border-[3px] border-black px-8 py-3 font-black text-sm uppercase tracking-widest shadow-[4px_4px_0px_#000] transition-all"
                >
                  Lihat Harga
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FITUR ANDALAN (KOTAK NGOTAK) */}
      <section id="features" className="py-16 bg-black border-y-[6px] border-black text-white">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-black uppercase text-center mb-10 tracking-tight text-[#faae2b]">Kenapa Harus PrimeFlow?</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Anti Banned V.2', desc: 'Algoritma rotasi IP yang bikin nomor bot WA aman dari badai blokir.', color: '#FF90E8' },
              { title: 'Auto Payment', desc: 'Integrasi QRIS. Pembeli transfer, sistem langsung verifikasi.', color: '#23A094' },
              { title: 'Agastra Grosir', desc: 'Stok abis? Kulakan di gudang pusat langsung dari dashboard.', color: '#faae2b' },
            ].map((fitur, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, x: -4, boxShadow: '6px 6px 0px #faae2b' }}
                className="bg-white text-black border-[3px] border-black p-6 shadow-[4px_4px_0px_#faae2b] transition-all"
              >
                <div className="w-10 h-10 border-[3px] border-black mb-4 shadow-[2px_2px_0px_#000]" style={{ backgroundColor: fitur.color }}></div>
                <h4 className="text-xl font-black uppercase tracking-tight mb-2">{fitur.title}</h4>
                <p className="font-bold text-sm leading-relaxed">{fitur.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TABLE (PROPORSIONAL) */}
      <section id="pricing" className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-black uppercase tracking-tight mb-3">Pilih <span className="bg-[#faae2b] px-3 border-[3px] border-black shadow-[4px_4px_0px_#000]">Paket Bot</span></h3>
          <p className="font-black uppercase text-[10px] tracking-widest bg-white border-2 border-black inline-block px-4 py-1 shadow-[2px_2px_0px_#000]">Sewa Mesin: Rp 20.000 / Bulan</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { pkg: 'A', price: '55.000', name: 'Starter', color: '#FFF' },
            { pkg: 'B', price: '110.000', name: 'Pro Seller', color: '#23A094' },
            { pkg: 'C', price: '165.000', name: 'Web Catalog', color: '#FF90E8' },
          ].map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6, x: -6, boxShadow: '8px 8px 0px #000' }}
              className="bg-white border-[3px] border-black p-6 shadow-[4px_4px_0px_#000] flex flex-col relative transition-all"
            >
              <div className="absolute -top-4 -right-4 w-10 h-10 border-[3px] border-black flex items-center justify-center font-black text-lg shadow-[2px_2px_0px_#000]" style={{ backgroundColor: p.color }}>
                {p.pkg}
              </div>
              <h4 className="text-lg font-black uppercase mb-1">{p.name}</h4>
              <p className="text-2xl font-black tracking-tight mb-6">Rp {p.price}</p>
              <ul className="font-bold text-xs space-y-2 mb-8 flex-1">
                <li>✔️ Auto Order WA</li>
                <li>✔️ Payment Gateway</li>
                <li>✔️ Dashboard Seller</li>
              </ul>
              <Link href={`/auth/register?pkg=${p.pkg}`}>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-white border-[3px] border-black py-2 font-black uppercase text-xs shadow-[2px_2px_0px_#000] hover:bg-black hover:text-white transition-colors"
                >
                  Pilih Paket {p.pkg}
                </motion.button>
              </Link>
            </motion.div>
          ))}

          {/* PAKET D - SANG RAJA */}
          <motion.div
            whileHover={{ y: -6, x: -6, boxShadow: '8px 8px 0px #000' }}
            className="bg-[#faae2b] border-[3px] border-black p-6 shadow-[6px_6px_0px_#000] flex flex-col relative z-10 transition-all md:-translate-y-2"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 font-black text-[10px] uppercase tracking-widest border-2 border-white">
              Terlaris 🔥
            </div>
            <h4 className="text-xl font-black uppercase mb-1 mt-2">Kingdom</h4>
            <p className="text-3xl font-black tracking-tight mb-6">Rp 200rb</p>
            <ul className="font-black text-xs space-y-2 mb-8 flex-1">
              <li>👑 WA + Telegram Bot</li>
              <li>👑 Domain Toko Sendiri</li>
              <li>👑 AI Anti-Ban v2.4</li>
              <li>👑 Priority Server</li>
            </ul>
            <Link href="/auth/register?pkg=D">
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full bg-black text-[#faae2b] border-[3px] border-black py-3 font-black text-sm uppercase shadow-[3px_3px_0px_#FFF] hover:bg-white hover:text-black hover:shadow-[3px_3px_0px_#000] transition-all"
              >
                Sikat Paket D!
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SAMSUL AI CTA BOX */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto bg-black text-white border-[6px] border-black p-8 md:p-10 shadow-[8px_8px_0px_#faae2b] flex flex-col md:flex-row items-center gap-8">
          <div className="text-7xl bg-white border-4 border-black p-2 shadow-[4px_4px_0px_#faae2b] transform -rotate-6">🤖</div>
          <div>
            <h5 className="text-2xl font-black uppercase mb-2 tracking-tight">Samsul AI Bilang:</h5>
            <p className="text-base font-bold leading-relaxed mb-6">
              "Woi Juragan! Jangan kelamaan mikir. Jualan APK Premium pake cara manual itu capek! Mending gabung <span className="text-[#faae2b]">PrimeFlow</span>, biar bot gue yang kerja!"
            </p>
            <Link href="/auth/register">
              <motion.button
                whileHover={{ y: -3, x: -3, boxShadow: '4px 4px 0px #000' }}
                whileTap={{ y: 3, x: 3, boxShadow: '0px 0px 0px #000' }}
                className="bg-[#FF90E8] text-black border-[3px] border-black px-6 py-3 font-black text-sm uppercase tracking-widest shadow-[3px_3px_0px_#000] transition-all"
              >
                Gass Daftar Boss! ⚡
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t-[6px] border-black py-10 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-black uppercase mb-3">Prime<span className="text-[#faae2b]" style={{ WebkitTextStroke: '1px black' }}>Flow</span></h2>
          <p className="font-black text-[10px] uppercase tracking-widest">
            &copy; 2026. Built by <span className="bg-[#faae2b] px-1 border border-black">Boss Chesta Azka</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}