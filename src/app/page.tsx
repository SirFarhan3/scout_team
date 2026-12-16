'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BarChartOutlined,
  BookOutlined,
  CalendarOutlined,
  CreditCardOutlined,
  DatabaseOutlined,
  FileTextOutlined,
  FlagOutlined,
  LockOutlined,
  QrcodeOutlined,
  SettingOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  TrophyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import Header from '@/components/Header';
import PageLoader from '@/components/PageLoader';
import { authService, UserSessionData } from '@/lib/auth';

interface QuickItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

interface PortalCategory {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  icon: React.ReactNode;
  spanFullOnDesktop?: boolean;
  theme: {
    border: string;
    iconBg: string;
    badgeBg: string;
    subtitleText: string;
    titleHover: string;
    ctaText: string;
    ctaArrow: string;
    pillHover: string;
  };
  items: QuickItem[];
  footerNote?: string;
}

export default function HomePage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSessionData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    authService
      .getCurrentUser()
      .then((user) => {
        if (cancelled) return;
        if (!user) {
          router.replace('/login');
          return;
        }
        if (user.role === 'superadmin') {
          router.replace('/superadmin');
          return;
        }
        if (user.school && !user.school.subscription_active) {
          router.replace('/billing');
          return;
        }
        setCurrentUser(user);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (loading) {
    return <PageLoader text="Memuat Portal Aplikasi..." />;
  }

  const isAdmin = currentUser?.role === 'admin';
  const operationalTarget = currentUser?.role === 'instruktur' ? '/scan' : '/dashboard';

  const categories: PortalCategory[] = [
    {
      id: 'operasional-latihan',
      badge: 'Kategori 01 • Lapangan',
      title: 'Operasional Latihan',
      subtitle: 'Dashboard, Presensi QR, Klasemen & Poin',
      description:
        'Pusat kendali saat latihan berlangsung: pantau ringkasan kehadiran, scan QR presensi (online & offline), kelola master poin, dan lihat klasemen regu & siswa terbaik.',
      primaryHref: operationalTarget,
      primaryLabel: 'Buka Operasional Latihan',
      icon: <QrcodeOutlined />,
      theme: {
        border: 'border-indigo-100 hover:border-indigo-500',
        iconBg: 'bg-indigo-600 text-white shadow-indigo-200',
        badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        subtitleText: 'text-indigo-600',
        titleHover: 'group-hover:text-indigo-600',
        ctaText: 'text-indigo-600',
        ctaArrow: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
        pillHover: 'hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700',
      },
      items: [
        { label: 'Dashboard', href: '/dashboard', icon: <AppstoreOutlined className="text-indigo-600" /> },
        { label: 'Scan QR', href: '/scan', icon: <QrcodeOutlined className="text-emerald-600" /> },
        { label: 'Klasemen', href: '/ranking', icon: <TrophyOutlined className="text-amber-500" /> },
        { label: 'Master Poin', href: '/manajemen/poin', icon: <BarChartOutlined className="text-indigo-600" /> },
      ],
    },
    {
      id: 'administrasi-gudep',
      badge: 'Kategori 02 • Administrasi',
      title: 'Administrasi Gudep',
      subtitle: 'Data Anggota, Regu, Log & Rekap Nilai',
      description:
        'Kelola data induk siswa & kartu QR, susunan regu, pencatatan log harian kegiatan, serta rekap nilai kehadiran siap ekspor Excel resmi sekolah.',
      primaryHref: '/administrasi',
      primaryLabel: 'Buka Administrasi Gudep',
      icon: <FileTextOutlined />,
      theme: {
        border: 'border-emerald-100 hover:border-emerald-500',
        iconBg: 'bg-emerald-600 text-white shadow-emerald-200',
        badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        subtitleText: 'text-emerald-600',
        titleHover: 'group-hover:text-emerald-600',
        ctaText: 'text-emerald-600',
        ctaArrow: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
        pillHover: 'hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700',
      },
      items: [
        { label: 'Data Siswa', href: '/manajemen/siswa', icon: <TeamOutlined className="text-indigo-600" /> },
        { label: 'Data Regu', href: '/manajemen/regu', icon: <FlagOutlined className="text-emerald-600" /> },
        { label: 'Log Harian', href: '/laporan/log-harian', icon: <BookOutlined className="text-indigo-600" /> },
        { label: 'Rekap Nilai & Export Excel', href: '/laporan/nilai', icon: <BarChartOutlined className="text-rose-600" /> },
      ],
      footerNote: 'Segera hadir di kategori ini: Buku Kas, Surat Menyurat, & LPJ.',
    },
    {
      id: 'kurikulum-ai',
      badge: 'Kategori 03 • Perencanaan',
      title: 'Kurikulum & AI',
      subtitle: 'Materi Latihan & Program Kerja AI',
      description:
        'Susun database materi latihan beserta daftar barang bawaan dan rancang program kerja tahunan Gugusdepan secara otomatis dengan bantuan AI Generator.',
      primaryHref: '/kurikulum',
      primaryLabel: 'Buka Kurikulum & AI',
      icon: <ThunderboltOutlined />,
      theme: {
        border: 'border-amber-100 hover:border-amber-500',
        iconBg: 'bg-amber-500 text-white shadow-amber-200',
        badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
        subtitleText: 'text-amber-600',
        titleHover: 'group-hover:text-amber-600',
        ctaText: 'text-amber-600',
        ctaArrow: 'bg-amber-50 text-amber-700 group-hover:bg-amber-500 group-hover:text-white',
        pillHover: 'hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800',
      },
      items: [
        {
          label: 'Materi + AI Generator',
          href: '/materi',
          icon: <DatabaseOutlined className="text-amber-600" />,
        },
        {
          label: 'Program Kerja + AI Generator',
          href: '/laporan/program-kerja',
          icon: <CalendarOutlined className="text-rose-600" />,
        },
      ],
      footerNote: 'Segera hadir di kategori ini: Tracker SKU/SKK Digital.',
    },
    {
      id: 'scout-toolkit',
      badge: 'Kategori 04 • Alat Bantu',
      title: 'Scout Toolkit',
      subtitle: 'Translasi Sandi & Alat Lapangan',
      description:
        'Kumpulan alat bantu praktis kegiatan kepramukaan di lapangan. Terjemahkan 7 jenis Sandi Pramuka secara instan (Morse + Audio Peluit, AN, AZ, Angka, Koordinat, Caesar, Balik).',
      primaryHref: '/toolkit',
      primaryLabel: 'Buka Scout Toolkit',
      icon: <ToolOutlined />,
      theme: {
        border: 'border-indigo-100 hover:border-indigo-500',
        iconBg: 'bg-emerald-600 text-white shadow-emerald-200',
        badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        subtitleText: 'text-emerald-600',
        titleHover: 'group-hover:text-emerald-600',
        ctaText: 'text-emerald-600',
        ctaArrow: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
        pillHover: 'hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700',
      },
      items: [
        {
          label: 'Translasi Sandi',
          href: '/sandi',
          icon: <LockOutlined className="text-emerald-600" />,
        },
      ],
      footerNote: 'Alat lapangan kepramukaan lainnya akan hadir di kategori ini.',
    },
    {
      id: 'pengaturan-billing',
      badge: 'Kategori 05 • Akun & Paket',
      title: 'Pengaturan & Billing',
      subtitle: 'Identitas Sekolah, Akun Pembina & Langganan',
      description:
        'Atur profil sekolah & Gugusdepan untuk laporan cetak, kelola akun pembina & pembantu pembina, serta pantau masa aktif paket, voucher, dan riwayat invoice.',
      primaryHref: '/admin-billing',
      primaryLabel: 'Buka Pengaturan & Billing',
      icon: <SettingOutlined />,
      spanFullOnDesktop: true,
      theme: {
        border: 'border-rose-100 hover:border-rose-500',
        iconBg: 'bg-rose-600 text-white shadow-rose-200',
        badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
        subtitleText: 'text-rose-600',
        titleHover: 'group-hover:text-rose-600',
        ctaText: 'text-rose-600',
        ctaArrow: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
        pillHover: 'hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700',
      },
      items: [
        {
          label: 'Pengaturan Sekolah',
          href: '/pengaturan',
          icon: <SettingOutlined className="text-slate-600" />,
        },
        {
          label: 'Akun Pembina',
          href: '/manajemen/pembina',
          icon: <UserOutlined className="text-indigo-600" />,
          adminOnly: true,
        },
        {
          label: 'Langganan & Invoice',
          href: '/billing',
          icon: <CreditCardOutlined className="text-amber-600" />,
          adminOnly: true,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <Header
          title="Portal Utama Gugusdepan"
          subtitle={`Selamat datang, ${currentUser?.full_name || 'Kakak Pembina'}! Pilih kategori modul yang ingin Anda gunakan.`}
        />

        {/* Banner Sambutan */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100">
            ⚜️ Pilih Kategori Modul
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            Mau Masuk ke Modul Apa Hari Ini?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
            Seluruh fitur ScoutFN tersusun rapi ke dalam 5 kategori utama. Klik langsung kartu kategori atau pintasan fitur di dalamnya.
          </p>
        </div>

        {/* 5 Card Kategori Utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const visibleItems = cat.items.filter((item) => !item.adminOnly || isAdmin);

            return (
              <div
                key={cat.id}
                role="link"
                tabIndex={0}
                onClick={() => router.push(cat.primaryHref)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    router.push(cat.primaryHref);
                  }
                }}
                className={`group cursor-pointer bg-white rounded-3xl p-6 sm:p-7 shadow-lg shadow-slate-200/50 border-2 ${cat.theme.border} transition-all duration-200 flex flex-col justify-between space-y-5 hover:-translate-y-0.5 ${
                  cat.spanFullOnDesktop ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-13 h-13 rounded-2xl flex items-center justify-center text-2xl shadow-md transition group-hover:scale-105 ${cat.theme.iconBg}`}
                    >
                      {cat.icon}
                    </div>
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${cat.theme.badgeBg}`}
                    >
                      {cat.badge}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`text-xl font-black text-slate-900 transition ${cat.theme.titleHover}`}
                    >
                      {cat.title}
                    </h3>
                    <p className={`text-xs font-bold mt-0.5 ${cat.theme.subtitleText}`}>
                      {cat.subtitle}
                    </p>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  {/* Pintasan Fitur di Dalam Kategori */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {visibleItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 text-[11px] font-bold text-slate-700 transition ${cat.theme.pillHover}`}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>

                  {cat.footerNote && (
                    <p className="text-[11px] text-slate-400 italic">{cat.footerNote}</p>
                  )}
                </div>

                <Link
                  href={cat.primaryHref}
                  onClick={(e) => e.stopPropagation()}
                  className="pt-4 border-t border-slate-100 flex items-center justify-between"
                >
                  <span className={`text-xs font-extrabold ${cat.theme.ctaText}`}>
                    {cat.primaryLabel}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition ${cat.theme.ctaArrow}`}
                  >
                    <ArrowRightOutlined />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
