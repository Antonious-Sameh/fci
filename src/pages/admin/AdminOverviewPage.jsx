import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import AdminLayout from '@/components/layouts/AdminLayout.jsx';
import StatsCard from '@/components/StatsCard.jsx';
import { Users, BookOpen, MessageSquare, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const AdminOverviewPage = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const stats = [
    { title: t('admin.total_students'), value: '1,248', icon: Users, color: 'text-blue-500' },
    { title: t('admin.total_courses'), value: '24', icon: BookOpen, color: 'text-indigo-500' },
    { title: t('admin.pending_requests'), value: '12', icon: MessageSquare, color: 'text-orange-500' },
    { title: t('admin.active_courses'), value: '845', icon: CheckCircle, color: 'text-emerald-500' }
  ];

  return (
    <AdminLayout>
      <Helmet><title>{t('admin.overview')} | Admin</title></Helmet>
      <div className="space-y-8" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="flex justify-between items-end">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t('admin.overview')}
          </h1>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatsCard 
              key={idx} 
              title={stat.title} 
              value={stat.value} 
              icon={stat.icon} 
              colorClass={stat.color} 
            />
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminOverviewPage;