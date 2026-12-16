'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import PageLoader from '@/components/PageLoader';
import { authService, UserSessionData } from '@/lib/auth';
import { dashboardService } from '@/services/dashboardService';
import {
  getBestTeams,
  getBestStudents,
  BestTeamResult,
  BestStudentResult,
} from '@/services/scoreService';
import StatCards from '@/app/dashboard/components/StatCards';
import QuickActions from '@/app/dashboard/components/QuickActions';
import RankReguCard from '@/app/dashboard/components/RankReguCard';
import RankStudentCard from '@/app/dashboard/components/RankStudentCard';

export default function DashboardPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserSessionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    hadirToday: 0,
    izinSakitToday: 0,
    belumAbsenToday: 0,
  });
  const [bestTeams, setBestTeams] = useState<BestTeamResult[]>([]);
  const [bestStudents, setBestStudents] = useState<BestStudentResult[]>([]);

  useEffect(() => {
    let cancelled = false;

    const initDashboard = async () => {
      try {
        const user = await authService.getCurrentUser();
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

        const [dashboardStats, teamsData, studentsData] = await Promise.all([
          dashboardService.getDashboardStats(),
          getBestTeams().catch(() => []),
          getBestStudents().catch(() => []),
        ]);

        if (cancelled) return;
        setStats(dashboardStats);
        setBestTeams(teamsData);
        setBestStudents(studentsData);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void initDashboard();
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (loading) {
    return <PageLoader text="Memuat Dashboard..." />;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <Header
          title="Dashboard Scout Management"
          subtitle={`Selamat datang kembali, ${currentUser?.full_name || 'Pembina'}!`}
        />

        <StatCards
          hadirToday={stats.hadirToday}
          izinSakitToday={stats.izinSakitToday}
          belumAbsenToday={stats.belumAbsenToday}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-1">
            <QuickActions isAdmin={currentUser?.role === 'admin'} />
          </div>

          <div className="md:col-span-2 space-y-6">
            <RankReguCard initialTeams={bestTeams} initialStudents={bestStudents} />
            <RankStudentCard initialStudents={bestStudents} initialTeams={bestTeams} />
          </div>
        </div>
      </div>
    </div>
  );
}
