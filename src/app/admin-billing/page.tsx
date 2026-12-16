'use client';

import React from 'react';
import {
  CreditCardOutlined,
  SettingOutlined,
  UserOutlined,
} from '@ant-design/icons';
import CategoryHubPage from '@/components/CategoryHubPage';

export default function AdminBillingHubPage() {
  return (
    <CategoryHubPage
      title="Pengaturan & Billing"
      subtitlePrefix="Kelola identitas sekolah, akun pembina, dan langganan"
      categoryBadge="Kategori 05 • Pengaturan & Billing"
      heading="Pilih Sub-Menu Pengaturan & Billing"
      description="Perbarui identitas sekolah pada laporan cetak, kelola akun pembina sekolah, serta pantau masa aktif paket & invoice."
      accent="rose"
      modules={[
        {
          title: 'Pengaturan Sekolah',
          badge: 'Profil & Keamanan',
          description:
            'Perbarui nama sekolah, kota, nomor Gugusdepan, NPSN, alamat, kontak, serta integrasi Telegram sekolah.',
          href: '/pengaturan',
          icon: <SettingOutlined className="text-xl text-slate-600" />,
          iconBoxClass: 'bg-slate-50 border-slate-200',
          ctaLabel: 'Buka Pengaturan Sekolah',
        },
        {
          title: 'Akun Pembina',
          badge: 'Khusus Admin',
          description:
            'Tambahkan atau kelola akun pembina, pelatih, serta pembantu pembina yang memiliki akses ke data sekolah Anda.',
          href: '/manajemen/pembina',
          icon: <UserOutlined className="text-xl text-indigo-600" />,
          iconBoxClass: 'bg-indigo-50 border-indigo-100',
          ctaLabel: 'Buka Akun Pembina',
          adminOnly: true,
        },
        {
          title: 'Langganan & Invoice',
          badge: 'Khusus Admin',
          description:
            'Cek masa aktif paket, kuota anggota & kredit AI, tukar kode voucher/lisensi, top-up token AI, dan cetak riwayat invoice.',
          href: '/billing',
          icon: <CreditCardOutlined className="text-xl text-amber-600" />,
          iconBoxClass: 'bg-amber-50 border-amber-100',
          ctaLabel: 'Buka Langganan & Invoice',
          adminOnly: true,
        },
      ]}
    />
  );
}
