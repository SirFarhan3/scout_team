'use client';

import React from 'react';
import {
  ClockCircleOutlined,
  CompassOutlined,
  FilePdfOutlined,
  LockOutlined,
} from '@ant-design/icons';
import CategoryHubPage from '@/components/CategoryHubPage';

export default function ScoutToolkitPage() {
  return (
    <CategoryHubPage
      title="Scout Toolkit"
      subtitlePrefix="Kumpulan alat bantu lapangan kepramukaan untuk"
      categoryBadge="Kategori 04 • Scout Toolkit"
      heading="Pilih Alat Lapangan"
      description="Alat bantu digital praktis yang siap digunakan langsung oleh pembina maupun peserta saat latihan di lapangan."
      accent="emerald"
      modules={[
        {
          title: 'Translasi Sandi Pramuka',
          badge: '7 Jenis Sandi',
          description:
            'Encode & Decode dua arah untuk Sandi Morse (dilengkapi Audio Peluit), Sandi AN, Sandi AZ, Sandi Angka, Koordinat Merah Putih, Sandi Geser (Caesar), dan Sandi Balik Kata.',
          href: '/sandi',
          icon: <LockOutlined className="text-xl text-emerald-600" />,
          iconBoxClass: 'bg-emerald-50 border-emerald-100',
          ctaLabel: 'Buka Translasi Sandi',
        },
      ]}
      upcomingTitle="Alat Lapangan Mendatang"
      upcomingSubtitle="Perangkat bantu tambahan untuk latihan rutin, penjelajahan, dan lomba regu."
      upcomingItems={[
        {
          title: 'Stopwatch & Timer Pos Lomba',
          description: 'Pengatur waktu pos pionering, yel-yel, dan wide game terhubung ke skor regu.',
          icon: <ClockCircleOutlined className="text-base text-slate-400" />,
        },
        {
          title: 'Panduan Simpul & Isyarat',
          description: 'Referensi cepat offline untuk isyarat peluit Morse, aba-aba PBB, dan tali-temali.',
          icon: <CompassOutlined className="text-base text-slate-400" />,
        },
        {
          title: 'Cetak Lembar Soal Sandi PDF',
          description: 'Generator lembar soal pos sandi siap print lengkap dengan kunci jawaban pembina.',
          icon: <FilePdfOutlined className="text-base text-slate-400" />,
        },
      ]}
    />
  );
}
