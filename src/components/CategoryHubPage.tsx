'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons';
import Header from '@/components/Header';
import PageLoader from '@/components/PageLoader';
import { authService, UserSessionData } from '@/lib/auth';

export interface HubModuleItem {
  title: string;
  badge: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  iconBoxClass: string;
  ctaLabel: string;
  adminOnly?: boolean;
}

export interface HubUpcomingItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface CategoryHubPageProps {
  title: string;
  subtitlePrefix: string;
  categoryBadge: string;
  heading: string;
  description: string;
  accent: 'emerald' | 'amber' | 'indigo' | 'rose';
  modules: HubModuleItem[];
  upcomingTitle?: string;
  upcomingSubtitle?: string;
  upcomingItems?: HubUpcomingItem[];
}

const ACCENT_STYLES = {
  emerald: {
    badge: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    cardHover: 'hover:border-emerald-400',
    titleHover: 'group-hover:text-emerald-600',
    ctaText: 'text-emerald-600',
    ctaArrow: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
  },
  amber: {
    badge: 'text-amber-800 bg-amber-50 border-amber-200',
    cardHover: 'hover:border-amber-400',
    titleHover: 'group-hover:text-amber-600',
    ctaText: 'text-amber-600',
    ctaArrow: 'bg-amber-50 text-amber-700 group-hover:bg-amber-500 group-hover:text-white',
  },
  indigo: {
    badge: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    cardHover: 'hover:border-indigo-400',
    titleHover: 'group-hover:text-indigo-600',
    ctaText: 'text-indigo-600',
    ctaArrow: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
  },
  rose: {
    badge: 'text-rose-700 bg-rose-50 border-rose-200',
    cardHover: 'hover:border-rose-400',
    titleHover: 'group-hover:text-rose-600',
    ctaText: 'text-rose-600',
    ctaArrow: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
  },
} as const;

export default function CategoryHubPage({
  title,
  subtitlePrefix,
  categoryBadge,
  heading,
  description,
  accent,
  modules,
  upcomingTitle,
  upcomingSubtitle,
  upcomingItems = [],
}: CategoryHubPageProps) {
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
    return <PageLoader text={`Memuat ${title}...`} />;
  }

  const isAdmin = currentUser?.role === 'admin';
  const visibleModules = modules.filter((m) => !m.adminOnly || isAdmin);
  const style = ACCENT_STYLES[accent];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <Header
          title={title}
          subtitle={`${subtitlePrefix} ${currentUser?.school?.name || 'Gugusdepan'}`}
        />

        {/* Banner & Tombol Kembali */}
        <div className="bg-white p-5 sm:p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span
              className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border ${style.badge}`}
            >
              {categoryBadge}
            </span>
            <h2 className="text-lg font-black text-slate-900">{heading}</h2>
            <p className="text-xs text-slate-500">{description}</p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-4 py-2.5 rounded-2xl transition shrink-0"
          >
            <ArrowLeftOutlined /> Kembali ke Portal
          </Link>
        </div>

        {/* Grid Sub-Kategori Aktif */}
        <div
          className={`grid grid-cols-1 gap-5 ${
            visibleModules.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleModules.map((mod) => (
            <Link
              key={mod.href}
              href={mod.href}
              className={`group bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg border-2 border-slate-100 ${style.cardHover} transition-all duration-200 flex flex-col justify-between space-y-5 hover:-translate-y-0.5`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${mod.iconBoxClass}`}
                  >
                    {mod.icon}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                    {mod.badge}
                  </span>
                </div>

                <div>
                  <h3 className={`text-base font-black text-slate-900 transition ${style.titleHover}`}>
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                <span className={`text-xs font-extrabold ${style.ctaText}`}>
                  {mod.ctaLabel}
                </span>
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition ${style.ctaArrow}`}
                >
                  <ArrowRightOutlined />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Modul Mendatang (jika ada) */}
        {upcomingItems.length > 0 && (
          <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-dashed border-slate-200 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-slate-800">
                  {upcomingTitle || 'Modul Mendatang'}
                </h3>
                {upcomingSubtitle && (
                  <p className="text-xs text-slate-400">{upcomingSubtitle}</p>
                )}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-3 py-1 rounded-full shrink-0">
                Segera Hadir
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-3 ${
                upcomingItems.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              }`}
            >
              {upcomingItems.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 space-y-1.5 opacity-80"
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <h4 className="text-xs font-bold text-slate-700">{item.title}</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
