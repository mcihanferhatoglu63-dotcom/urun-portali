import React from 'react';

export default function Home() {
  const projects = [
    {
      id: 'site-yonetim',
      title: 'Apartman & Site Yönetim Platformu',
      badge: 'GÖRSEL SİTE MİMARİSİ',
      description: 'Daire haritası, otomatik aidat takibi ve canlı gelir-gider raporlaması.',
      link: 'https://mcf-site-yonetimi-2.vercel.app',
      accent: 'from-emerald-500 to-teal-500',
      badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
      hoverGlow: 'group-hover:shadow-emerald-500/25 group-hover:border-emerald-400/60',
      actionText: 'Site Paneline Git',
      external: true,
      type: 'site',
    },
    {
      id: 'pos-adisyon',
      title: 'Restoran & Kafe POS Adisyon Sistemi',
      badge: 'CANLI MASA HARİTASI',
      description: 'Çoklu garson senkronizasyonu, QR menü ve anlık adisyon yönetimi.',
      link: 'https://pos-adisyon-system.vercel.app',
      accent: 'from-cyan-500 to-blue-600',
      badgeStyle: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
      hoverGlow: 'group-hover:shadow-cyan-500/25 group-hover:border-cyan-400/60',
      actionText: 'POS Ekranını Aç',
      external: true,
      type: 'pos',
    },
    {
      id: 'turizm-hub',
      title: 'MCF Turizm & Acente',
      badge: 'CANLI MODÜL',
      description: 'Otel, pansiyon, tur, otobüs ve uçak kontenjanları; aracı komisyon takibi ve tek tıkla WhatsApp PNR Voucher gönderimi.',
      link: 'https://mcf-turizm-agent.vercel.app/',
      accent: 'from-indigo-500 to-purple-600',
      badgeStyle: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/30',
      hoverGlow: 'group-hover:shadow-indigo-500/25 group-hover:border-indigo-400/60',
      actionText: 'Acente Hub’a Git',
      external: false,
      type: 'turizm',
    },
    {
      id: 'kurulum-motoru',
      title: 'MCF Kurulum & Güncelleme Motoru',
      badge: 'MASAÜSTÜ YAZILIM ARACI',
      description: 'Anahtar kelimeyle yazılım arama, tek tıkla kurulum ve mevcut uygulamaları hızlı güncelleme motoru.',
      link: 'https://drive.google.com/file/d/1zhFx5asbIij0FezNWI91s_anT0tiJhv-/view?usp=sharing',
      accent: 'from-teal-500 to-cyan-600',
      badgeStyle: 'bg-teal-500/15 text-teal-300 border-teal-400/30',
      hoverGlow: 'group-hover:shadow-teal-500/25 group-hover:border-teal-400/60',
      actionText: 'Kurulum Aracını İndir',
      external: true,
      type: 'installer',
    },
{
      id: 'mcf-games',
      title: 'MCF Games Arcade Hub',
      badge: 'İNTERAKTİF OYUN VİTRİNİ',
      description: 'Tarayıcı ve mobil uyumlu arcade oyunlar; yüksek skor, hızlı başlangıç ve akıcı kontrol deneyimi.',
      link: 'BURAYA_OYUNUN_GERCEK_URL_VEYA_DRIVE_LINKINI_YAZIN',
      accent: 'from-amber-500 to-emerald-500',
      badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
      hoverGlow: 'group-hover:shadow-amber-500/25 group-hover:border-amber-400/60',
      actionText: 'Oyuna Gir',
      external: true,
      type: 'game',
    },
    {
      id: 'fiyat-takip',
      title: 'MCF Fiyat Takip',
      badge: 'FİYAT & DEĞİŞİM İZLEME',
      description: 'Hedef ürün ve piyasa fiyatlarını takip etme, düşüş/artış değişimlerini görme ve hızlı kontrol paneli.',
      link: 'https://mcf-fiyat-takip.vercel.app/',
      accent: 'from-emerald-500 to-blue-600',
      badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
      hoverGlow: 'group-hover:shadow-emerald-500/25 group-hover:border-emerald-400/60',
      actionText: 'Fiyat Takibe Git',
      external: true,
      type: 'price',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#041d15] via-[#092b2e] to-[#0a192f] text-slate-100 font-sans selection:bg-emerald-500 selection:text-white relative overflow-x-hidden">
      
      {/* KUZEY IŞIKLARI (AURORA) DİNAMİK AMBİYANS KÜRELERİ */}
      <div className="absolute top-0 left-0 w-[600px] h-[700px] bg-emerald-500/20 blur-[160px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-teal-400/15 blur-[180px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-0 right-0 w-[600px] h-[700px] bg-blue-600/25 blur-[160px] pointer-events-none -z-10 rounded-full" />

      {/* NAVBAR / HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-[#071d20]/80 border-b border-teal-900/40 px-4 sm:px-8 py-4 shadow-lg shadow-black/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* LOGO & MARKA */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-900/90 border border-teal-600/40 p-1.5 flex items-center justify-center shadow-lg shadow-emerald-950/40 overflow-hidden shrink-0">
              <img 
                src="/logo.png" 
                alt="MCF Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="truncate">
              <span className="block font-extrabold text-xs sm:text-base text-white tracking-wide truncate">
                MCF TECHNOLOGY & SOFTWARE SOLUTIONS
              </span>
            </div>
          </div>

          <a 
            href="#demo"
            className="px-4 py-2 text-xs font-bold rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:opacity-90 transition-all shadow-md shadow-emerald-900/40 border border-teal-400/30 shrink-0"
          >
            Sistemleri İncele
          </a>
        </div>
      </header>

      {/* HERO ALANI */}
      <section className="max-w-5xl mx-auto text-center pt-14 sm:pt-20 pb-10 sm:pb-16 px-4 relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300 text-xs font-bold mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Canlı Önizleme & Araçlar
        </div>
        <h1 className="text-3xl sm:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
          Yönetimi Kolaylaştıran <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            İnteraktif Arayüzler
          </span>
        </h1>
      </section>

      {/* INTERACTIVE DASHBOARD CARDS GRID */}
      <section id="demo" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target={project.external ? '_blank' : '_self'}
              rel={project.external ? 'noopener noreferrer' : ''}
              className={`group relative rounded-3xl border border-teal-900/50 bg-[#0a2327]/60 p-6 transition-all duration-500 hover:-translate-y-2 backdrop-blur-2xl shadow-2xl shadow-black/40 ${project.hoverGlow} flex flex-col justify-between overflow-hidden`}
            >
              {/* Kart İçi Kuzey Işıkları Parlaması */}
              <div className="absolute -top-24 -right-24 w-52 h-52 bg-gradient-to-br from-emerald-500/15 via-teal-500/15 to-blue-500/15 blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />

              <div className="mb-6 relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-3 py-1 text-[10px] font-extrabold tracking-wider uppercase border rounded-full ${project.badgeStyle}`}>
                    {project.badge}
                  </span>
                  <span className="text-xs font-bold text-teal-300/80 group-hover:text-cyan-300 transition-colors flex items-center gap-1 shrink-0">
                    {project.type === 'installer' ? 'İndir' : 'Canlı Modül'}
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2 group-hover:text-teal-200 transition-colors">
                  {project.title}
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm font-medium leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* HER KARTA ÖZGÜ ÖNİZLEME PENCERESİ */}
              <div className="relative w-full h-64 rounded-2xl bg-[#06181b]/80 border border-teal-900/60 p-4 overflow-hidden group-hover:border-teal-500/40 transition-all shadow-inner">
                
                <div className="flex items-center justify-between pb-3 border-b border-teal-900/60">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <span className="text-[10px] text-teal-300/80 font-mono font-semibold pl-1 truncate">
                      {project.type === 'site' && 'site-admin-v2.0'}
                      {project.type === 'pos' && 'pos-terminal-v3.1'}
                      {project.type === 'turizm' && 'turizm-b2b-hub-v1.0'}
                      {project.type === 'installer' && 'mcf-setup-engine-v1.0'}
                      {project.type === 'game' && 'mcf-games-hub-v1.0'}
                      {project.type === 'price' && 'mcf-fiyat-takip-v1.0'}
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono font-bold border border-emerald-500/30 shrink-0">
                    {project.type === 'installer' ? 'EXE' : 'ONLINE'}
                  </span>
                </div>

                {/* 1. KART: SİTE YÖNETİMİ */}
                {project.type === 'site' && (
                  <div className="pt-4 grid grid-cols-3 gap-2.5 h-full">
                    <div className="col-span-1 space-y-2">
                      <div className="text-[9px] font-mono text-teal-300/80 uppercase font-bold">Blok / Daire</div>
                      <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-between text-[10px] text-emerald-200 font-bold">
                        <span>A-12</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 text-[10px] text-slate-300">
                        A-13
                      </div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 text-[10px] text-slate-300">
                        B-04
                      </div>
                    </div>

                    <div className="col-span-2 space-y-2.5">
                      <div className="p-2.5 rounded-xl bg-[#0a2327] border border-teal-900/80 flex justify-between items-center shadow-sm">
                        <div>
                          <div className="text-[8px] text-slate-300 font-semibold">Aylık Aidat</div>
                          <div className="text-xs font-black text-emerald-400">₺48.500</div>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">Ödendi</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#0a2327]/60 border border-teal-900/60 space-y-1.5">
                        <div className="flex justify-between text-[8px] text-slate-300 font-bold">
                          <span>Gelir Dağılımı</span>
                          <span className="text-emerald-300">%92</span>
                        </div>
                        <div className="w-full bg-[#06181b] h-2 rounded-full overflow-hidden p-0.5 border border-teal-900">
                          <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full w-[92%] rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. KART: POS ADİSYON */}
                {project.type === 'pos' && (
                  <div className="pt-4 grid grid-cols-3 gap-2.5 h-full">
                    <div className="col-span-2 space-y-2">
                      <div className="text-[9px] font-mono text-teal-300/80 uppercase font-bold">Masa Düzeni</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="p-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-center text-[9px] text-emerald-200 font-extrabold">
                          Masa 1 <span className="block text-[7px] font-normal text-slate-300">Dolu</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-[#0a2327] border border-teal-900/60 text-center text-[9px] text-slate-400">
                          Masa 2 <span className="block text-[7px]">Boş</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-center text-[9px] text-cyan-200 font-extrabold">
                          Masa 3 <span className="block text-[7px] font-normal text-slate-300">Hesap</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-center text-[9px] text-emerald-200 font-extrabold">
                          Masa 4 <span className="block text-[7px] font-normal text-slate-300">Dolu</span>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-1 space-y-2">
                      <div className="text-[9px] font-mono text-teal-300/80 uppercase font-bold">#104</div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/80 text-[8px] space-y-1 shadow-sm">
                        <div className="flex justify-between text-slate-200">
                          <span>2x Latte</span>
                          <span>₺180</span>
                        </div>
                        <div className="flex justify-between text-slate-200">
                          <span>1x Tatlı</span>
                          <span>₺140</span>
                        </div>
                        <div className="border-t border-teal-900 pt-1 flex justify-between font-extrabold text-cyan-300">
                          <span>Top.</span>
                          <span>₺320</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. KART: MCF TURİZM & ACENTE */}
                {project.type === 'turizm' && (
                  <div className="pt-4 space-y-2.5 h-full">
                    <div className="space-y-1.5">
                      <div className="text-[9px] font-mono text-indigo-300 uppercase font-bold">Kontenjan Durumu</div>
                      <div className="p-2 rounded-lg bg-indigo-500/20 border border-indigo-400/40 text-[10px] text-indigo-200 font-bold flex justify-between items-center">
                        <span>Kızkalesi Otel</span>
                        <span className="text-emerald-400">6 Kalan</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 text-[10px] text-slate-300 flex justify-between items-center">
                        <span>Kapadokya Tur</span>
                        <span className="text-emerald-400">12 Kalan</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0a2327] border border-teal-900/80 text-[9px] space-y-1">
                      <div className="flex justify-between text-indigo-300 font-mono font-bold">
                        <span>PNR-9281</span>
                        <span className="text-emerald-400">+300 ₺</span>
                      </div>
                      <div className="text-slate-300 truncate">Ahmet Yılmaz (Otel)</div>
                      <div className="text-[8px] text-emerald-400 font-semibold">✓ WhatsApp Voucher Hazır</div>
                    </div>
                  </div>
                )}

                {/* 4. KART: MCF KURULUM & GÜNCELLEME MOTORU */}
                {project.type === 'installer' && (
                  <div className="pt-3.5 space-y-2 h-full font-mono">
                    <div className="px-2.5 py-1.5 rounded-lg bg-[#0a2327] border border-teal-800/80 text-[9px] text-teal-200 flex items-center justify-between">
                      <span>🔍 Ara: AnyDesk, TeamViewer</span>
                      <span className="text-emerald-400 text-[8px]">24 Paket</span>
                    </div>
                    <div className="space-y-1.5 text-[9px]">
                      <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-between">
                        <span className="text-emerald-200 font-bold">AnyDesk</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[8px]">Kuruldu ✓</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 flex items-center justify-between">
                        <span className="text-slate-300">TeamViewer</span>
                        <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[8px]">Güncelle</span>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 flex items-center justify-between">
                        <span className="text-slate-300">Sessiz Kurulum</span>
                        <span className="text-teal-300 text-[8px] font-bold">Tek Tık</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. KART: MCF GAMES ARCADE HUB */}
                {project.type === 'game' && (
                  <div className="pt-3.5 grid grid-cols-3 gap-2 h-full font-mono">
                    <div className="col-span-2 space-y-1.5">
                      <div className="text-[9px] text-amber-300/90 uppercase font-bold">Oyun Seçkisi</div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-400/35 text-center text-[9px] text-amber-200 font-bold">
                          Flying Fish <span className="block text-[7px] font-normal text-slate-300">60 FPS</span>
                        </div>
                        <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-center text-[9px] text-emerald-200 font-bold">
                          Arcade #2 <span className="block text-[7px] font-normal text-slate-300">Aktif</span>
                        </div>
                        <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 text-center text-[9px] text-slate-300">
                          Arcade #3 <span className="block text-[7px] text-teal-300/70">Web & Mobil</span>
                        </div>
                        <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 text-center text-[9px] text-slate-300">
                          Arcade #4 <span className="block text-[7px] text-teal-300/70">Yeni</span>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-1 space-y-1.5">
                      <div className="text-[9px] text-amber-300/90 uppercase font-bold">Skor</div>
                      <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/80 text-[8px] space-y-1.5">
                        <div className="text-slate-300">Rekor: <span className="text-amber-300 font-bold">4.820</span></div>
                        <div className="text-slate-300">Can: <span className="text-rose-400 font-bold">3 ♥</span></div>
                        <div className="border-t border-teal-900 pt-1 text-[7px] text-emerald-300 font-bold">
                          Dokunmatik
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 6. KART: MCF FİYAT TAKİP */}
                {project.type === 'price' && (
                  <div className="pt-3.5 space-y-2 h-full font-mono">
                    <div className="flex items-center justify-between text-[9px] text-emerald-300/90 uppercase font-bold">
                      <span>Takip Listesi</span>
                      <span className="text-cyan-300">Canlı İzleme</span>
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-between text-[9px]">
                      <div>
                        <div className="text-white font-bold">Ürün #01</div>
                        <div className="text-[7px] text-emerald-300">Hedef Altında</div>
                      </div>
                      <div className="text-right">
                        <div className="text-emerald-300 font-bold">₺1.450</div>
                        <div className="text-[7px] text-emerald-400">▼ %12</div>
                      </div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0a2327] border border-teal-900/60 flex items-center justify-between text-[9px]">
                      <div>
                        <div className="text-slate-200 font-bold">Ürün #02</div>
                        <div className="text-[7px] text-slate-400">Sabit İzleniyor</div>
                      </div>
                      <div className="text-right">
                        <div className="text-cyan-300 font-bold">₺890</div>
                        <div className="text-[7px] text-cyan-400">● %0</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-[#071d20]/90 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                  <span className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${project.accent} shadow-2xl shadow-black/50 transform group-hover:scale-105 transition-transform flex items-center gap-2 border border-white/20`}>
                    {project.actionText}
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>

              </div>
            </a>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-teal-900/40 bg-[#071d20] py-8 text-center text-xs text-teal-300/70 font-medium px-4">
        © 2026 MCF TECHNOLOGY & SOFTWARE SOLUTIONS - Tüm Hakları Saklıdır.
      </footer>
    </div>
  );
}