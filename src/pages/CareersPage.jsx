import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { mockCareers } from '@/data/mockData';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { 
  ChevronRight, BrainCircuit, Layout, Server, 
  Smartphone, ShieldCheck, Database, Bot, Layers 
} from 'lucide-react';

const CareersPage = () => {
  const { t, language } = useLanguage();
  const isAr = language === 'ar';

  // خريطة الأيقونات عشان نربطها بالـ ID اللي في الـ mockData
  const iconMap = {
    'foundation': <BrainCircuit className="w-7 h-7 text-orange-500" />,
    'frontend': <Layout className="w-7 h-7 text-blue-500" />,
    'backend': <Server className="w-7 h-7 text-emerald-500" />,
    'fullstack': <Layers className="w-7 h-7 text-purple-500" />,
    'mobile': <Smartphone className="w-7 h-7 text-red-500" />,
    'data-analysis': <Database className="w-7 h-7 text-amber-500" />,
    'ai': <Bot className="w-7 h-7 text-indigo-500" />,
    'cyber': <ShieldCheck className="w-7 h-7 text-cyan-500" />,
  };

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-7xl mx-auto" dir={isAr ? 'rtl' : 'ltr'}>
        
        {/* 🔥 Header Section - واجهة تشرف بجد */}
        <div className="relative mb-16 p-10 md:p-16 rounded-[3.5rem] bg-card border border-border shadow-2xl shadow-primary/5 overflow-hidden">
          <div className="relative z-10 text-center md:text-start">
            <h1 className="text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r from-primary via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              {t('careers.title')}
            </h1>
            <p className="text-muted-foreground text-xl max-w-3xl font-medium leading-relaxed">
              {t('careers.subtitle')}
            </p>
          </div>
          {/* ديكورات خلفية مودرن */}
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-64 h-64 bg-blue-500/5 rounded-full blur-[80px]"></div>
        </div>

        {/* 🚀 Careers Grid */}
        <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {mockCareers.map((career) => (
            <div 
              key={career.id} 
              className="group relative flex flex-col bg-card border border-border hover:border-primary/50 rounded-[2.8rem] p-8 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-3"
            >
              {/* Badge for Roadmap Length */}
              <div className="absolute top-6 right-8 flex flex-col items-end">
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60">
                   {isAr ? 'المراحل' : 'Levels'}
                </span>
                <span className="text-2xl font-black text-primary">
                  {career.levels?.length || 0}
                </span>
              </div>

              {/* Icon Container */}
              <div className="mb-8 p-5 w-fit rounded-3xl bg-secondary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                {iconMap[career.id] || <BrainCircuit />}
              </div>

              {/* Content */}
              <h2 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">
                {t(`careers.paths.${career.id}.name`)}
              </h2>
              
              <p className="text-foreground/70 text-sm leading-relaxed mb-6 font-medium line-clamp-3">
                {t(`careers.paths.${career.id}.desc`)}
              </p>
              
              {/* Special Quote/Why */}
              <div className="mb-8 p-4 rounded-2xl bg-secondary/50 border-l-4 border-primary italic text-[13px] text-muted-foreground">
                "{t(`careers.paths.${career.id}.why`)}"
              </div>

              {/* Action Button */}
              <Link 
                to={`/careers/${career.id}`} 
                className="mt-auto group/btn flex items-center justify-between w-full p-2 pl-6 pr-2 rounded-2xl bg-foreground text-background font-bold hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95"
              >
                <span className="text-sm">{t('careers.view_roadmap')}</span>
                <div className="p-3 rounded-xl bg-background/10 group-hover/btn:bg-white/20 transition-colors">
                  <ChevronRight className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CareersPage;