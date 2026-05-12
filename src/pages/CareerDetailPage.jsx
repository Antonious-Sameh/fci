import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { mockCareers } from '@/data/mockData';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { ChevronLeft, CheckCircle2, ArrowRight, BookOpen, Layout, Flag } from 'lucide-react';

const CareerDetailPage = () => {
  const { careerPath: id } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const isAr = language === 'ar';

  const careerData = mockCareers.find(c => c.id === id);

  if (!careerData) return null;

  return (
    <DashboardLayout>
      {/* استخدمنا bg-background عشان يقلب مع الثيم تلقائياً */}
      <div className="min-h-screen bg-background p-4 md:p-12 transition-colors duration-300" dir={isAr ? 'rtl' : 'ltr'}>
        <div className="max-w-4xl mx-auto">
          
          {/* 🔙 زر الرجوع - متوافق مع الوضع الليلي */}
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-all mb-12"
          >
            <ChevronLeft className={`w-5 h-5 transition-transform group-hover:-translate-x-1 ${isAr ? 'rotate-180 group-hover:translate-x-1' : ''}`} />
            <span className="text-sm font-bold tracking-tight">{t('actions.back')}</span>
          </button>

          {/* 📄 الهيدر - خطوط موزونة ومساحات مريحة */}
          <header className="mb-16 border-b border-border pb-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-md text-[11px] font-black uppercase tracking-[0.1em] mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              {isAr ? 'مسار احترافي' : 'Professional Path'}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight tracking-tight">
              {t(`careers.paths.${id}.name`)}
            </h1>
            
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl font-medium">
              {t(`careers.paths.${id}.desc`)}
            </p>
          </header>

          {/* 🗺️ التايم لاين - تصميم "نظيف" يبرز في كل الأوضاع */}
          <div className="relative">
            {/* الخط الواصل - يتغير لونه في الدارك مود ليبقى خافتاً */}
            <div className={`absolute top-0 bottom-0 w-[2px] bg-border ${isAr ? 'right-[15px] md:right-[23px]' : 'left-[15px] md:left-[23px]'}`}></div>

            <div className="space-y-16">
              {careerData.levels.map((level, lIdx) => (
                <section key={lIdx} className={`relative ${isAr ? 'pr-12 md:pr-20' : 'pl-12 md:pl-20'}`}>
                  
                  {/* نقطة المستوى - White in Light / Dark Gray in Dark */}
                  <div className={`absolute top-0 ${isAr ? 'right-0' : 'left-0'} w-8 h-8 md:w-12 md:h-12 bg-card border-2 border-border rounded-full flex items-center justify-center z-10 shadow-sm group-hover:border-primary transition-colors`}>
                    <span className="text-muted-foreground text-xs font-black">{lIdx + 1}</span>
                  </div>

                  <div className="mb-8">
                    <h2 className="text-2xl font-black text-foreground mb-8 flex items-center gap-3">
                       {level.title}
                    </h2>

                    <div className="grid gap-5">
                      {/* عرض الدروس (Items) - كروت تفاعلية */}
                      {level.items && level.items.map((item, iIdx) => (
                        <div 
                          key={iIdx}
                          className="group flex items-center justify-between bg-card border border-border p-6 rounded-2xl hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-default"
                        >
                          <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                              <BookOpen className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-1">{item.name}</h4>
                              <p className="text-sm text-muted-foreground font-medium leading-snug">{item.detail}</p>
                            </div>
                          </div>
                          <div className="hidden md:block">
                             <ArrowRight className={`w-5 h-5 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all ${isAr ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                          </div>
                        </div>
                      ))}

                      {/* عرض الاختيارات (Choices) - شبكة منظمة */}
                      {level.isChoice && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                          {level.choices.map((choice, cIdx) => (
                            <div key={cIdx} className="bg-secondary/30 border border-border p-8 rounded-[2rem] group hover:bg-card hover:border-primary/30 transition-all">
                              <div className="flex items-center gap-2 mb-6">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                  <Layout className="w-4 h-4 text-primary" />
                                </div>
                                <h4 className="text-primary font-black text-sm uppercase tracking-wider">{choice.path}</h4>
                              </div>
                              <ul className="space-y-4">
                                {choice.steps.map((s, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-3 text-sm font-bold text-foreground/80 leading-tight">
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary/40 group-hover:text-primary transition-colors" />
                                    {s}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* 🏁 Footer - تباين عالٍ وشكل نهائي محترم */}
          <footer className="mt-24 p-10 md:p-16 rounded-[3rem] bg-foreground text-background text-center relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-16 h-16 bg-background/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Flag className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-black mb-4">
                {isAr ? 'جاهز للانطلاق؟' : 'Ready to Launch?'}
              </h3>
              <p className="text-background/60 text-base font-medium mb-10 max-w-md mx-auto leading-relaxed">
                {isAr ? 'هذا المسار صُمم ليكون دليلك الشامل من الصفر حتى الاحتراف في سوق العمل.' : 'This roadmap is designed to be your comprehensive guide from zero to job-ready.'}
              </p>
              <button className="px-12 py-4 bg-primary text-white rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-primary/20">
                {isAr ? 'ابدأ رحلة التعلم' : 'Start Your Journey'}
              </button>
            </div>
          </footer>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CareerDetailPage;