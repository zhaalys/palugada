"use client";

import Image from "next/image";
import { useState } from "react";

export default function MenuScreen() {
  const [panelOpen, setPanelOpen] = useState(true);
  const [musicOn, setMusicOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);


  return (
    <main className="relative h-dvh w-full overflow-hidden bg-slate-950 font-sans text-white">
      <div className="absolute inset-0">
        <Image
          src="/bg-new.jpg"
          alt="Kenangan Palugada"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div
        className={`pointer-events-none absolute inset-0 z-[5] bg-cover bg-center transition-transform duration-500 ease-out ${
          panelOpen ? "translate-x-0" : "-translate-x-[42%]"
        }`}
        style={{ backgroundImage: "url('/bg-kiri.png')" }}
      />
      <div
        className={`pointer-events-none absolute inset-0 z-[6] hidden bg-[linear-gradient(90deg,rgba(5,27,63,0.88)_0%,rgba(7,42,88,0.7)_26%,rgba(10,56,112,0.35)_48%,transparent_68%)] transition-transform duration-500 ease-out md:block ${
          panelOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      />

      <button
        type="button"
        onClick={() => setPanelOpen((open) => !open)}
        aria-label={panelOpen ? "Tutup panel kiri" : "Buka panel kiri"}
        aria-expanded={panelOpen}
        className="fixed top-4 left-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center text-white drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)] transition-all duration-200 hover:scale-110 hover:text-sky-200 active:scale-95"
      >
        <PanelToggleIcon open={panelOpen} />
      </button>

      <aside
        className={`absolute inset-y-0 left-0 z-10 flex w-full flex-col overflow-hidden transition-transform duration-500 ease-out md:w-[40%] ${
          panelOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(6,24,58,0.92)_0%,rgba(10,43,96,0.86)_50%,rgba(22,82,156,0.72)_100%)] md:hidden" />

        <div className="relative z-10 flex h-full flex-col overflow-y-auto px-[7%] pt-[68px] pb-[104px] [scrollbar-color:rgba(125,211,252,0.45)_transparent] [scrollbar-width:thin] md:px-8 md:pt-[72px] lg:px-10">
          <div className="shrink-0 drop-shadow-[0_10px_24px_rgba(2,16,42,0.55)]">
            <Image
              src="/palugada-logo.png"
              alt="Palugada"
              width={2180}
              height={721}
              priority
              className="h-auto w-full max-w-[280px] md:max-w-[320px] lg:max-w-[360px]"
            />
          </div>

          <div className="mt-7 max-w-[410px] space-y-4 text-[14.5px] leading-[1.7] text-white/95 drop-shadow-[0_2px_6px_rgba(2,16,42,0.6)] md:mt-8 md:max-w-[min(410px,33vw)] md:text-[clamp(13px,1.05vw,15px)] lg:space-y-5">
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

        <div className="absolute bottom-[5vh] left-[6%] z-20 flex items-center gap-3 md:left-10">
          <button
            type="button"
            onClick={() => setMusicOn((on) => !on)}
            aria-label={musicOn ? "Matikan musik" : "Nyalakan musik"}
            aria-pressed={musicOn}
            title="Musik"
            className={`flex h-11 w-11 cursor-pointer items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
              musicOn
                ? "text-white drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)] hover:text-sky-200"
                : "text-white/50 hover:text-white"
            }`}
          >
            <MusicIcon muted={!musicOn} />
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSettingsOpen((open) => !open)}
              aria-label="Pengaturan"
              aria-expanded={settingsOpen}
              title="Pengaturan"
              className={`flex h-11 w-11 cursor-pointer items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                settingsOpen
                  ? "text-sky-200 drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)]"
                  : "text-white drop-shadow-[0_2px_8px_rgba(0,20,60,0.7)] hover:text-sky-200"
              }`}
            >
              <GearIcon />
            </button>

            {settingsOpen && (
              <div className="absolute bottom-14 left-0 w-56 rounded-lg border border-sky-300/25 bg-[#0b2f68] p-3 shadow-[0_16px_40px_rgba(2,12,32,0.6)]">
                <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-sky-200/80">
                  Pengaturan
                </p>
                <div className="flex flex-col gap-3">
                  <SettingRow
                    label="Musik"
                    checked={musicOn}
                    onToggle={() => setMusicOn((on) => !on)}
                  />
                  <SettingRow
                    label="Efek Suara"
                    checked={sfxOn}
                    onToggle={() => setSfxOn((on) => !on)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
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
            landscape untuk melanjutkan.
          </p>
        </div>
        <div className="mt-2 h-1 w-24 rounded-full bg-sky-400/40" />
      </div>

    </main>
  );
}

function SettingRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-bold tracking-wide text-white/90">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onToggle}
        className={`relative h-6 w-11 cursor-pointer rounded-full border transition-colors duration-200 ${
          checked
            ? "border-sky-300/60 bg-sky-500/70"
            : "border-white/25 bg-white/10"
        }`}
      >
        <span
          className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white shadow-[0_2px_6px_rgba(0,20,60,0.5)] transition-all duration-200 ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function MusicIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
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
      {muted && <path d="M4 4l16 16" />}
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6"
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
      className="h-6 w-6"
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
