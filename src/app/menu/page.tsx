'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import PageLoader from '@/components/PageLoader';
import { authService, UserSessionData } from '@/lib/auth';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BarChartOutlined,
  BookOutlined,
  CalendarOutlined,
  CreditCardOutlined,
  DatabaseOutlined,
  FlagOutlined,
  LockOutlined,
  QrcodeOutlined,
  SettingOutlined,
  TeamOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons';

interface MenuItem {
  title: string;
  description: string;
  path: string;
  icon: React.ReactNode;
  badge: string;
  color: string;
  adminOnly?: boolean;
}

interface MenuCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  badgeClass: string;
  items: MenuItem[];
}

export default function MenuDirectoryPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSessionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    authService.getCurrentUser().then((user) => {
      if (cancelled) return;
      if (!user) {
        router.replace('/login');
        return;
      }
      if (user.role === 'superadmin') {
        router.replace('/superadmin');
        return;
      }
      setCurrentUser(user);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [router]);

  const isAdmin = currentUser?.role === 'admin';

  const categoryGroups: MenuCategoryGroup[] = [
    {
      id: 'operasional-latihan',
      title: '1. Operasional Latihan',
      subtitle: 'Dashboard, presensi QR (online & offline), klasemen, dan master poin',
      badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      items: [
        {
          title: 'Dashboard',
          description: 'Ringkasan kehadiran hari ini, pintasan cepat, dan leaderboard regu & siswa terbaik.',
          path: '/dashboard',
          icon: <AppstoreOutlined className="text-xl text-indigo-600" />,
          badge: 'Beranda',
          color: 'bg-indigo-50 border-indigo-100',
        },
        {
          title: 'Scan QR',
          description: 'Pemindaian QR presensi (online & offline-first) atau input absensi massal per kelas.',
          path: '/scan',
          icon: <QrcodeOutlined className="text-xl text-emerald-600" />,
          badge: 'Presensi',
          color: 'bg-emerald-50 border-emerald-100',
        },
        {
          title: 'Klasemen',
          description: 'Lihat klasemen regu & siswa terbaik, rincian poin, serta input skor minigames.',
          path: '/ranking',
          icon: <TrophyOutlined className="text-xl text-amber-600" />,
          badge: 'Leaderboard',
          color: 'bg-amber-50 border-amber-100',
        },
        {
          title: 'Master Poin',
          description: 'Kelola katalog preset poin reward/minigame dan pengurangan kedisiplinan.',
          path: '/manajemen/poin',
          icon: <BarChartOutlined className="text-xl text-indigo-600" />,
          badge: 'Poin',
          color: 'bg-indigo-50 border-indigo-100',
        },
      ],
    },
    {
      id: 'administrasi-gudep',
      title: '2. Administrasi Gudep',
      subtitle: 'Data siswa, regu, log harian, dan rekap nilai Excel (segera: Kas, Surat, LPJ)',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      items: [
        {
          title: 'Data Siswa',
          description: 'Kelola data seluruh anggota pramuka, kelas, NTA, regu, dan unduh kartu QR.',
          path: '/manajemen/siswa',
          icon: <TeamOutlined className="text-xl text-indigo-600" />,
          badge: 'Database',
          color: 'bg-indigo-50 border-indigo-100',
        },
        {
          title: 'Data Regu',
          description: 'Tambahkan regu baru (Putra, Putri, Campuran), atur anggota regu, dan pantau skor.',
          path: '/manajemen/regu',
          icon: <FlagOutlined className="text-xl text-emerald-600" />,
          badge: 'Database',
          color: 'bg-emerald-50 border-emerald-100',
        },
        {
          title: 'Log Harian',
          description: 'Catatan harian kegiatan latihan, dokumentasi, dan evaluasi rutin pembina.',
          path: '/laporan/log-harian',
          icon: <BookOutlined className="text-xl text-indigo-600" />,
          badge: 'Logbook',
          color: 'bg-indigo-50 border-indigo-100',
        },
        {
          title: 'Rekap Nilai & Export Excel',
          description: 'Rekapitulasi nilai latihan, statistik kehadiran, dan ekspor Excel resmi sekolah.',
          path: '/laporan/nilai',
          icon: <BarChartOutlined className="text-xl text-rose-600" />,
          badge: 'Laporan',
          color: 'bg-rose-50 border-rose-100',
        },
      ],
    },
    {
      id: 'kurikulum-ai',
      title: '3. Kurikulum & AI',
      subtitle: 'Materi latihan & program kerja berbantuan AI (segera: SKU/SKK Digital)',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      items: [
        {
          title: 'Materi + AI Generator',
          description: 'Database materi latihan & barang bawaan peserta dilengkapi AI Lesson Generator.',
          path: '/materi',
          icon: <DatabaseOutlined className="text-xl text-amber-600" />,
          badge: 'Kurikulum AI',
          color: 'bg-amber-50 border-amber-100',
        },
        {
          title: 'Program Kerja + AI Generator',
          description: 'Rancangan program kerja tahunan Gugusdepan dan jadwal latihan berbantuan AI.',
          path: '/laporan/program-kerja',
          icon: <CalendarOutlined className="text-xl text-rose-600" />,
          badge: 'Program AI',
          color: 'bg-rose-50 border-rose-100',
        },
      ],
    },
    {
      id: 'scout-toolkit',
      title: '4. Scout Toolkit',
      subtitle: 'Alat bantu praktis kegiatan kepramukaan di lapangan',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      items: [
        {
          title: 'Translasi Sandi',
          description: 'Terjemahkan 7 jenis sandi (Morse + Peluit, AN, AZ, Angka, Koordinat, Caesar, Balik).',
          path: '/sandi',
          icon: <LockOutlined className="text-xl text-emerald-600" />,
          badge: 'Toolkit',
          color: 'bg-emerald-50 border-emerald-100',
        },
      ],
    },
    {
      id: 'pengaturan-billing',
      title: '5. Pengaturan & Billing',
      subtitle: 'Pengaturan identitas sekolah, akun pembina, dan langganan & invoice',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
      items: [
        {
          title: 'Pengaturan Sekolah',
          description: 'Perbarui profil identitas sekolah & Gugusdepan serta pengaturan akun.',
          path: '/pengaturan',
          icon: <SettingOutlined className="text-xl text-slate-600" />,
          badge: 'Pengaturan',
          color: 'bg-slate-50 border-slate-200',
        },
        {
          title: 'Akun Pembina',
          description: 'Kelola akun pembina, pelatih, serta pembantu pembina khusus sekolah Anda.',
          path: '/manajemen/pembina',
          icon: <UserOutlined className="text-xl text-indigo-600" />,
          badge: 'Admin',
          color: 'bg-indigo-50 border-indigo-100',
          adminOnly: true,
        },
        {
          title: 'Langganan & Invoice',
          description: 'Cek masa aktif paket, kuota anggota/AI, aktivasi kode voucher, dan riwayat invoice.',
          path: '/billing',
          icon: <CreditCardOutlined className="text-xl text-amber-600" />,
          badge: 'Billing',
          color: 'bg-amber-50 border-amber-100',
          adminOnly: true,
        },
      ],
    },
  ];

  if (loading) {
    return <PageLoader text="Memuat Direktori Menu..." />;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <Header
          title="Direktori Menu Aplikasi"
          subtitle="Pusat akses cepat seluruh fitur ScoutFN berdasarkan 5 kategori utama"
        />

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Navigasi Terstruktur Gugusdepan</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Pilih fitur dari 5 kategori utama di bawah ini.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-xl transition"
            >
              Portal Kategori
            </Link>
            <Link
              href="/dashboard"
              className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition"
            >
              ← Dashboard
            </Link>
          </div>
        </div>

        <div className="space-y-8">
          {categoryGroups.map((group) => {
            const visibleItems = group.items.filter((m) => !m.adminOnly || isAdmin);
            if (visibleItems.length === 0) return null;

            return (
              <section key={group.id} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div>
                    <h3 className="text-base font-black text-slate-900">{group.title}</h3>
                    <p className="text-xs text-slate-500">{group.subtitle}</p>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${group.badgeClass}`}
                  >
                    {visibleItems.length} Fitur
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {visibleItems.map((menu) => (
                    <Link
                      key={menu.path}
                      href={menu.path}
                      className="p-5 rounded-3xl border border-slate-200/80 hover:border-indigo-300 transition-all duration-200 bg-white hover:shadow-md flex flex-col justify-between space-y-4 group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${menu.color}`}
                          >
                            {menu.icon}
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                            {menu.badge}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition">
                            {menu.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                            {menu.description}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600">
                        <span>Buka Menu</span>
                        <ArrowRightOutlined className="transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
