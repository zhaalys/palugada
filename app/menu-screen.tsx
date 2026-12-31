"use client";

import Image from "next/image";
import { useState } from "react";

export default function MenuScreen() {
  const [panelOpen, setPanelOpen] = useState(true);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#06214d] font-sans text-white">
      <div className="hero-photo absolute inset-0">
        <Image
          src="/bg-new.jpg"
          alt="Kenangan Palugada"
          fill
          priority
          sizes="100vw"
          className="hero-photo-img object-cover object-center"
        />
      </div>

      <div
        className={`decor-waves pointer-events-none absolute inset-0 z-[5] bg-cover bg-center transition-transform duration-500 ease-out ${
          panelOpen ? "translate-x-0" : "-translate-x-[42%]"
        }`}
        style={{ backgroundImage: "url('/bg-kiri.png')" }}
      />
      <div
        className={`decor-scrim pointer-events-none absolute inset-0 z-[6] bg-[linear-gradient(90deg,rgba(5,27,63,0.88)_0%,rgba(7,42,88,0.7)_26%,rgba(10,56,112,0.35)_48%,transparent_68%)] transition-transform duration-500 ease-out ${
          panelOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      />

      <button
        type="button"
        onClick={() => setPanelOpen((open) => !open)}
        aria-label={panelOpen ? "Tutup panel kiri" : "Buka panel kiri"}
        aria-expanded={panelOpen}
        className="fixed top-3 left-3 z-30 flex h-9 w-9 cursor-pointer items-center justify-center text-white drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)] transition-all duration-200 hover:scale-110 hover:text-sky-200 active:scale-95 lg:top-4 lg:left-4 lg:h-10 lg:w-10"
      >
        <PanelToggleIcon open={panelOpen} />
      </button>

      <aside
        className={`side-panel absolute inset-y-0 left-0 z-10 flex flex-col overflow-hidden transition-transform duration-500 ease-out ${
          panelOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="panel-mobile-bg absolute inset-0 bg-[linear-gradient(140deg,rgba(6,24,58,0.94)_0%,rgba(10,43,96,0.9)_50%,rgba(22,82,156,0.82)_100%)]" />

        <div className="panel-scroll relative z-10 flex h-full flex-col overflow-y-auto px-[8%] pt-[64px] pb-[84px] [scrollbar-color:rgba(125,211,252,0.45)_transparent] [scrollbar-width:thin] min-[560px]:px-5 min-[560px]:pt-[54px] min-[560px]:pb-[68px] lg:px-10 lg:pt-[72px] lg:pb-[104px]">
          <div className="shrink-0 drop-shadow-[0_10px_24px_rgba(2,16,42,0.55)]">
            <Image
              src="/palugada-logo.png"
              alt="Palugada"
              width={2180}
              height={721}
              priority
              className="h-auto w-full max-w-[240px] min-[560px]:max-w-[180px] lg:max-w-[360px]"
            />
          </div>

          <div className="mt-6 max-w-[410px] space-y-4 text-[14px] leading-[1.65] text-white/95 drop-shadow-[0_2px_6px_rgba(2,16,42,0.6)] min-[560px]:mt-3 min-[560px]:max-w-[min(410px,35vw)] min-[560px]:space-y-2 min-[560px]:text-[11.5px] min-[560px]:leading-[1.55] md:text-[12.5px] lg:mt-8 lg:space-y-5 lg:text-[15px] lg:leading-[1.7]">
            <p className="text-[1.25em] font-extrabold tracking-wide text-white">
              Halo semuanya!
            </p>
            <p>
              Nggak kerasa, perjalanan PKL aku di Greenpeace sudah selesai. Aku mau
              mengucapkan terima kasih banyak kepada seluruh kakak-kakak di Greenpeace
              yang sudah menerima aku, membimbing, membantu, dan memberikan kesempatan
              untuk belajar selama PKL.
            </p>
            <p>
              Selama di sini, aku mendapatkan banyak pengalaman, ilmu, dan pelajaran baru
              yang pastinya sangat berharga buat aku ke depannya. Terima kasih juga karena
              sudah memberikan kepercayaan kepada aku untuk terlibat dalam berbagai
              kegiatan dan pekerjaan di Greenpeace.
            </p>
            <p>
              Aku juga minta maaf kalau selama PKL ada kesalahan, baik dalam perkataan
              maupun pekerjaan aku, atau kalau pernah merepotkan kakak-kakak.
            </p>
            <p>
              Senang banget bisa menjadi bagian dari Greenpeace walaupun hanya dalam
              waktu sementara. Semoga semua hal baik yang Greenpeace perjuangkan bisa
              terus membawa perubahan positif.
            </p>
            <p>
              Sekali lagi, terima kasih banyak atas semuanya, Kak! Semoga kita bisa
              bertemu dan bekerja sama lagi di lain kesempatan.
            </p>
          </div>
        </div>

        <div className="absolute bottom-4 left-[8%] z-20 flex items-center gap-1.5 text-white/90 min-[560px]:bottom-3 min-[560px]:left-5 min-[560px]:gap-1 lg:bottom-[5vh] lg:left-10 lg:gap-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)] min-[560px]:h-7 min-[560px]:w-7 lg:h-11 lg:w-11"
          >
            <MusicIcon />
          </span>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)] min-[560px]:h-7 min-[560px]:w-7 lg:h-11 lg:w-11"
          >
            <GearIcon />
          </span>
        </div>

        <p className="mobile-desktop-hint absolute right-3 bottom-4 z-20 max-w-[170px] items-center gap-1.5 text-right text-[10px] font-semibold leading-tight text-sky-100/85 drop-shadow-[0_2px_6px_rgba(0,20,60,0.7)]">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2.5" y="4" width="19" height="12" rx="2" />
            <path d="M8 20h8M12 16v4" />
          </svg>
          <span>Disarankan buka di laptop/PC untuk tampilan terbaik</span>
        </p>
      </aside>

      <div className="rotate-overlay fixed inset-0 z-[100] flex-col items-center justify-center gap-6 bg-[linear-gradient(160deg,#0a2f68_0%,#061a3d_60%,#04122b_100%)] px-8 text-center">
        <Image
          src="/palugada-logo.png"
          alt="Palugada"
          width={2180}
          height={721}
          className="h-auto w-full max-w-[200px] opacity-95"
        />
        <div className="rotate-hint-icon text-sky-200">
          <svg
            viewBox="0 0 64 64"
            className="h-20 w-20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="20" y="6" width="24" height="52" rx="5" />
            <path d="M28 12h8" />
            <circle cx="32" cy="51" r="1.5" fill="currentColor" />
          </svg>
        </div>
        <div>
          <p className="text-lg font-extrabold uppercase tracking-[0.12em] text-white">
            Putar Layar ke Landscape
          </p>
          <p className="mt-2 text-sm leading-relaxed text-sky-100/80">
            Halaman ini paling seru dibuka dalam posisi miring. Putar HP kamu ke
            landscape untuk melanjutkan. Disarankan buka di laptop/PC untuk tampilan
            terbaik.
          </p>
        </div>
        <div className="mt-2 h-1 w-24 rounded-full bg-sky-400/40" />
      </div>
    </main>
  );
}

function MusicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 17V5l10-2v12" />
      <circle cx="6.5" cy="17" r="2.5" />
      <circle cx="16.5" cy="15" r="2.5" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="7" />
      <path d="M19 12h2.5M16.95 16.95l1.77 1.77M12 19v2.5M7.05 16.95l-1.77 1.77M5 12H2.5M7.05 7.05L5.28 5.28M12 5V2.5M16.95 7.05l1.77-1.77" />
    </svg>
  );
}

function PanelToggleIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M9 4v16" />
      <path d={open ? "M15.5 9L12.5 12l3 3" : "M12.5 9l3 3-3 3"} />
    </svg>
  );
}
