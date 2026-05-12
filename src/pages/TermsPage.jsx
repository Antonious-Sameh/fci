import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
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
import { Library, ChevronRight, ChevronLeft } from 'lucide-react';
import { academicYears, terms } from '@/data/mockUniversityData.js';

const TermsPage = () => {
  const { year } = useParams();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const yearData = academicYears.find(y => y.id === year);
  const yearTitle = yearData ? t(`university.${yearData.key}`) : `Year ${year}`;

  return (
    <>
      <Helmet>
        <title>{yearTitle} - {t('university.title')} | Student Core</title>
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
                <BreadcrumbLink asChild><Link to="/university">{t('university.title')}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{yearTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t('university.select_term')}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {terms.map((term) => (
              <Link to={`/university/${year}/${term.id}`} key={term.id} className="block">
                <Card className="interactive-card h-full relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Library className="w-32 h-32 -mr-8 -mt-8" />
                  </div>
                  <CardHeader>
                    <div className="p-3 bg-secondary text-secondary-foreground w-fit rounded-xl mb-4">
                      <Library className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-2xl">{t(`university.${term.key}`)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-primary font-medium mt-6">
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

export default TermsPage;