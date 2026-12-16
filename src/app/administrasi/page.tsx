'use client';

import React from 'react';
import {
  BarChartOutlined,
  BookOutlined,
  FileTextOutlined,
  FlagOutlined,
  MailOutlined,
  TeamOutlined,
  WalletOutlined,
} from '@ant-design/icons';
import CategoryHubPage from '@/components/CategoryHubPage';

export default function AdministrasiGudepPage() {
  return (
    <CategoryHubPage
      title="Administrasi Gudep"
      subtitlePrefix="Pusat data induk, buku catatan, dan laporan resmi"
      categoryBadge="Kategori 02 • Administrasi Gudep"
      heading="Pilih Sub-Menu Administrasi"
      description="Kelola database anggota, struktur regu, log harian latihan, hingga ekspor rekap nilai Excel."
      accent="emerald"
      modules={[
        {
          title: 'Data Siswa',
          badge: 'Database Anggota',
          description:
            'Kelola data induk seluruh anggota Pramuka, kelas, Nomor Tanda Anggota (NTA), penempatan regu, serta unduh massal kartu QR presensi.',
          href: '/manajemen/siswa',
          icon: <TeamOutlined className="text-xl text-indigo-600" />,
          iconBoxClass: 'bg-indigo-50 border-indigo-100',
          ctaLabel: 'Buka Data Siswa',
        },
        {
          title: 'Data Regu',
          badge: 'Struktur Regu',
          description:
            'Buat dan kelola regu Putra, Putri, maupun Campuran, atur pembagian anggota ke dalam regu, dan pantau perolehan skor regu.',
          href: '/manajemen/regu',
          icon: <FlagOutlined className="text-xl text-emerald-600" />,
          iconBoxClass: 'bg-emerald-50 border-emerald-100',
          ctaLabel: 'Buka Data Regu',
        },
        {
          title: 'Log Harian Kegiatan',
          badge: 'Logbook Latihan',
          description:
            'Catat agenda latihan rutin, materi yang terlaksana, dan evaluasi kegiatan Gugusdepan secara terstruktur per tanggal.',
          href: '/laporan/log-harian',
          icon: <BookOutlined className="text-xl text-amber-600" />,
          iconBoxClass: 'bg-amber-50 border-amber-100',
          ctaLabel: 'Buka Log Harian',
        },
        {
          title: 'Rekap Nilai & Export Excel',
          badge: 'Laporan Resmi',
          description:
            'Pantau persentase kehadiran dan predikat nilai anggota, lalu ekspor langsung ke file Excel (.xlsx) resmi sekolah.',
          href: '/laporan/nilai',
          icon: <BarChartOutlined className="text-xl text-rose-600" />,
          iconBoxClass: 'bg-rose-50 border-rose-100',
          ctaLabel: 'Buka Rekap Nilai',
        },
      ]}
      upcomingTitle="Modul Administrasi Mendatang"
      upcomingSubtitle="Fitur tambahan yang sedang disiapkan untuk melengkapi administrasi Gugusdepan."
      upcomingItems={[
        {
          title: 'Buku Kas & Iuran',
          description: 'Pencatatan iuran rutin siswa, pemasukan, dan pengeluaran kas Gugusdepan.',
          icon: <WalletOutlined className="text-base text-slate-400" />,
        },
        {
          title: 'Surat Menyurat Gudep',
          description: 'Generator surat izin orang tua, dispensasi lomba, dan surat aktif Pramuka.',
          icon: <MailOutlined className="text-base text-slate-400" />,
        },
        {
          title: 'Laporan LPJ Kegiatan',
          description: 'Penyusunan laporan pertanggungjawaban kegiatan & anggaran untuk Mabigus.',
          icon: <FileTextOutlined className="text-base text-slate-400" />,
        },
      ]}
    />
  );
}
