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
import { BookOpen, FolderOpen } from 'lucide-react';
import { academicYears, terms, subjects } from '@/data/mockUniversityData.js';

const SubjectsListPage = () => {
  const { year, term } = useParams();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const yearData = academicYears.find(y => y.id === year);
  const termData = terms.find(tItem => tItem.id === term);
  
  const yearTitle = yearData ? t(`university.${yearData.key}`) : `Year ${year}`;
  const termTitle = termData ? t(`university.${termData.key}`) : `Term ${term}`;

  const availableSubjects = subjects[year]?.[term] || [];

  return (
    <>
      <Helmet>
        <title>{termTitle} - {yearTitle} | Student Core</title>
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
                <BreadcrumbLink asChild><Link to={`/university/${year}`}>{yearTitle}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{termTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {t('university.subjects')}
            </h1>
            <p className="text-muted-foreground">{t('university.select_subject')}</p>
          </div>

          {availableSubjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableSubjects.map((subject) => (
                <Link to={`/university/${year}/${term}/${subject.id}`} key={subject.id} className="block">
                  <Card className="interactive-card h-full flex flex-col">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-primary/10 text-primary rounded-lg">
                          <BookOpen className="w-6 h-6" />
                        </div>
                        <CardTitle className="text-xl">{subject.name[language]}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <p className={`text-muted-foreground mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                        {subject.description[language]}
                      </p>
                      <div className="mt-auto w-full pt-4 border-t border-border flex items-center justify-between text-sm font-medium text-primary">
                        <span>{t('actions.view_details')}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="bg-muted/30 border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <FolderOpen className="w-16 h-16 text-muted-foreground/50 mb-4" />
                <p className="text-lg text-muted-foreground font-medium">{t('content.no_content')}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </DashboardLayout>
    </>
  );
};

export default SubjectsListPage;