import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Code2, Database, Globe, Cpu, ShieldAlert, ArrowRightLeft } from 'lucide-react';

const DepartmentsPage = () => {
  const { t, language } = useLanguage();

  const departments = [
    { id: 'cs', icon: <Code2 className="w-8 h-8 text-blue-500" />, color: "from-blue-500/20 to-blue-600/5" },
    { id: 'is', icon: <Database className="w-8 h-8 text-amber-500" />, color: "from-amber-500/20 to-amber-600/5" },
    { id: 'it', icon: <Globe className="w-8 h-8 text-indigo-500" />, color: "from-indigo-500/20 to-indigo-600/5" },
    { id: 'ai', icon: <Cpu className="w-8 h-8 text-purple-500" />, color: "from-purple-500/20 to-purple-600/5" },
    { id: 'cyber', icon: <ShieldAlert className="w-8 h-8 text-red-500" />, color: "from-red-500/20 to-red-600/5" },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="relative mb-12 p-8 rounded-[2.5rem] bg-gradient-to-br from-primary/10 via-transparent to-transparent border border-primary/5 overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl font-black mb-4 tracking-tight">
              {t('departments.title')}
            </h1>
            <p className="text-muted-foreground text-lg max-w-3xl font-medium leading-relaxed">
              {t('departments.subtitle')}
            </p>
          </div>
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        {/* Departments Grid */}
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => (
            <div 
              key={dept.id} 
              className="group relative flex flex-col bg-card/50 backdrop-blur-sm border border-border hover:border-primary/40 rounded-[2rem] p-8 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden"
            >
              {/* Type Badge */}
              <div className="flex justify-between items-start mb-8">
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${dept.color} shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                  {dept.icon}
                </div>
                <div className="text-right">
                  <span className="text-[10px] block font-bold text-muted-foreground uppercase tracking-widest mb-1">
                    {t('departments.type_label')}
                  </span>
                  <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs font-bold">
                    {t(`departments.list.${dept.id}.type`)}
                  </span>
                </div>
              </div>

              {/* Content */}
              <h2 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                {t(`departments.list.${dept.id}.name`)}
              </h2>
              
              <p className="text-foreground/70 text-sm leading-relaxed mb-6">
                {t(`departments.list.${dept.id}.desc`)}
              </p>

              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 mb-8">
                <p className="text-[13px] font-semibold text-primary leading-snug">
                   💡 {t(`departments.list.${dept.id}.suitable`)}
                </p>
              </div>

              {/* Action */}
              <Link 
                to={`/departments/${dept.id}`} 
                className="mt-auto flex items-center justify-between group/btn w-full py-4 px-6 rounded-2xl bg-foreground text-background font-bold hover:bg-primary hover:text-white transition-all shadow-lg"
              >
                <span>{t('departments.view_details')}</span>
                <ArrowRightLeft className={`w-5 h-5 transition-transform duration-300 ${language === 'ar' ? 'rotate-180 group-hover/btn:rotate-0' : 'group-hover/btn:rotate-180'}`} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DepartmentsPage;