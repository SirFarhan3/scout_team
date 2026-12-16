'use client';

import React from 'react';
import {
  CalendarOutlined,
  CheckSquareOutlined,
  DatabaseOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import CategoryHubPage from '@/components/CategoryHubPage';

export default function KurikulumAiPage() {
  return (
    <CategoryHubPage
      title="Kurikulum & AI"
      subtitlePrefix="Perencanaan materi latihan & program kerja AI untuk"
      categoryBadge="Kategori 03 • Kurikulum & AI"
      heading="Pilih Sub-Menu Kurikulum & AI"
      description="Susun materi latihan beserta daftar barang bawaan serta rancangan program kerja tahunan dengan bantuan AI Generator."
      accent="amber"
      modules={[
        {
          title: 'Materi + AI Generator',
          badge: 'Bank Materi',
          description:
            'Kelola katalog materi latihan rutin beserta daftar perlengkapan wajib & opsional, atau rancang run-down pertemuan otomatis dengan AI.',
          href: '/materi',
          icon: <DatabaseOutlined className="text-xl text-amber-600" />,
          iconBoxClass: 'bg-amber-50 border-amber-100',
          ctaLabel: 'Buka Materi & AI Generator',
        },
        {
          title: 'Program Kerja + AI Generator',
          badge: 'Perencanaan Tahunan',
          description:
            'Susun jadwal dan program kerja tahunan Gugusdepan per golongan & pangkalan secara cepat menggunakan AI Proker Generator.',
          href: '/laporan/program-kerja',
          icon: <CalendarOutlined className="text-xl text-rose-600" />,
          iconBoxClass: 'bg-rose-50 border-rose-100',
          ctaLabel: 'Buka Program Kerja',
        },
      ]}
      upcomingTitle="Modul Kurikulum Mendatang"
      upcomingSubtitle="Fitur lanjutan untuk pengujian dan pengembangan kompetensi peserta didik."
      upcomingItems={[
        {
          title: 'Tracker SKU & SKK Digital',
          description: 'Checklist kelulusan poin SKU/SKK per siswa beserta daftar anggota siap dilantik.',
          icon: <CheckSquareOutlined className="text-base text-slate-400" />,
        },
        {
          title: 'Bank Soal & Kuis Pramuka',
          description: 'Kumpulan soal latihan & kuis cerdas cermat Pramuka yang terhubung ke poin regu.',
          icon: <QuestionCircleOutlined className="text-base text-slate-400" />,
        },
      ]}
    />
  );
}
