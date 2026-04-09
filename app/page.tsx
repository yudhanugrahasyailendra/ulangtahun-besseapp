'use client';

import { useState, useRef } from 'react';

export default function Home() {
  const [showSurprise, setShowSurprise] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleClick = () => {
    setShowSurprise(true);
    setTimeout(() => {
      audioRef.current?.play();
    }, 500);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-rose-100 via-fuchsia-100 to-violet-200 p-6 text-center">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-72 w-72 rounded-full bg-violet-300/40 blur-3xl" />
      <div className="pointer-events-none absolute right-12 top-24 h-24 w-24 rounded-full bg-white/50 blur-xl" />

      {!showSurprise ? (
        <section className="relative z-10 w-full max-w-xl rounded-3xl border border-white/60 bg-white/55 p-10 shadow-2xl backdrop-blur-xl">
          <h1 className="mb-5 text-3xl font-black text-slate-800 sm:text-4xl">
            Ada sesuatu untukmu di sini
          </h1>
          <button
            onClick={handleClick}
            className="btn-pop rounded-full bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-500 px-9 py-3 text-xl font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            Wajib di klik NAH NAH NAH ! 🗿
          </button>
        </section>
      ) : (
        <section className="animate-slow-fade relative z-10 w-full max-w-3xl rounded-3xl border border-white/60 bg-white/65 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
          <h1 className="mb-4 text-4xl font-black text-transparent bg-gradient-to-r from-pink-600 to-violet-600 bg-clip-text sm:text-5xl">
            Selamat Ulang Tahun, Diks See 🎉
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg leading-relaxed text-slate-700">
            Semoga hari-harimu penuh dengan kebahagiaan dan kesenangan.  <br />
            Kalau bertanya ki, Kenapa foto lama kita' pasang kak ? <br /> 
            Karena apa di' belum ketemu lagi sejak zaman dahulu kala. 😅🙏🏻
          </p>

          <img
            src="/images/Esse.jpg"
            alt="Foto Besse"
            className="mx-auto mb-6 h-64 w-64 rounded-3xl border-4 border-white object-cover shadow-xl ring-8 ring-pink-100/70"
          />

          <p className="text-md text-slate-700">
            Terima kasih atas semua yang telah dilakukan, semoga hari-hari ta' penuh dengan kebahagiaan dan kesenangan.
            Sekian dan terima gaji 🙏🏻
            <br />
            <br />
            Karya ini dipersembahkan oleh Programmer abal-abal 🙏🏻 
          </p>

          <audio ref={audioRef} src="/sounds/Dewi.mp3" loop />
        </section>
      )}
    </main>
  );
}
