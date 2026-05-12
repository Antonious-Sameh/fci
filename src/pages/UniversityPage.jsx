import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';
import DashboardLayout from '@/components/layouts/DashboardLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '@/components/ui/breadcrumb';
import { Calendar, ChevronRight, ChevronLeft } from 'lucide-react';
import { academicYears } from '@/data/mockUniversityData.js';

const UniversityPage = () => {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  return (
    <>
      <Helmet>
        <title>{t('university.title')} | Student Core</title>
      </Helmet>
      
      <DashboardLayout>
        <div className="space-y-6">
          <Breadcrumb dir={isRTL ? 'rtl' : 'ltr'} className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild><Link to="/">{t('breadcrumbs.home')}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{t('university.title')}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t('university.select_year')}
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {academicYears.map((year) => (
              <Link to={`/university/${year.id}`} key={year.id} className="block">
                <Card className="interactive-card h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Calendar className="w-24 h-24 -mr-6 -mt-6" />
                  </div>
                  <CardHeader>
                    <div className="p-3 bg-primary/10 w-fit rounded-xl mb-4">
                      <Calendar className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{t(`university.${year.key}`)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-primary font-medium mt-4">
                      <span>{t('actions.view_details')}</span>
                      {isRTL ? (
                        <ChevronLeft className="w-5 h-5 ml-auto group-hover:-translate-x-1 transition-transform" />
                      ) : (
                        <ChevronRight className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform" />
                      )}
                    </div>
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

export default UniversityPage;