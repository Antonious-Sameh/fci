import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';
import DashboardLayout from '@/components/layouts/DashboardLayout.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, BookOpen, Briefcase, Building2, Bookmark } from 'lucide-react';

const HomePage = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  
  // Mock User
  const userName = language === 'ar' ? 'أليكس' : 'Alex';

  const navCards = [
    {
      to: '/university',
      icon: GraduationCap,
      title: t('sidebar.universities'),
      desc: t('university.select_year'),
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      span: 'md:col-span-2 lg:col-span-2'
    },
    {
      to: '/courses',
      icon: BookOpen,
      title: t('sidebar.courses'),
      desc: 'Browse all available courses',
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10',
      span: 'col-span-1'
    },
    {
      to: '/my-courses',
      icon: Bookmark,
      title: t('dashboard.my_courses'),
      desc: 'Access your enrolled courses',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      span: 'col-span-1'
    },
    {
      to: '/careers',
      icon: Briefcase,
      title: t('sidebar.careers'),
      desc: 'Explore career paths',
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
      span: 'col-span-1'
    },
    {
      to: '/departments',
      icon: Building2,
      title: t('sidebar.departments'),
      desc: 'View all departments',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      span: 'col-span-1'
    }
  ];

  return (
    <>
      <Helmet>
        <title>{t('sidebar.dashboard')} | Student Core</title>
      </Helmet>
      
      <DashboardLayout>
        <div className="space-y-8">
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 tracking-tight">
              {t('dashboard.greeting', { name: userName })}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {t('dashboard.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {navCards.map((card, idx) => (
              <Link to={card.to} key={idx} className={`block ${card.span}`}>
                <Card className="interactive-card h-full">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${card.bg}`}>
                        <card.icon className={`w-8 h-8 ${card.color}`} />
                      </div>
                      <CardTitle className="text-xl md:text-2xl">{card.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className={`text-base ${isRTL ? 'text-right' : 'text-left'}`}>
                      {card.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default HomePage;