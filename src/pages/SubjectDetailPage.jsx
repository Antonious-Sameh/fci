import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import DashboardLayout from '@/components/layouts/DashboardLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '@/components/ui/breadcrumb';
import { FileDown, UploadCloud, CalendarClock, Video } from 'lucide-react';
import { academicYears, terms, subjects, subjectDetails } from '@/data/mockUniversityData.js';

const SubjectDetailPage = () => {
  const { year, term, subject } = useParams();
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const yearData = academicYears.find(y => y.id === year);
  const termData = terms.find(tItem => tItem.id === term);
  const subjectData = subjects[year]?.[term]?.find(s => s.id === subject);
  const details = subjectDetails[subject] || { lectures: [], sections: [], assignments: [] };
  
  const yearTitle = yearData ? t(`university.${yearData.key}`) : `Year ${year}`;
  const termTitle = termData ? t(`university.${termData.key}`) : `Term ${term}`;
  const subjectTitle = subjectData ? subjectData.name[language] : `Subject ${subject}`;

  return (
    <>
      <Helmet>
        <title>{subjectTitle} | Student Core</title>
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
                <BreadcrumbLink asChild><Link to={`/university/${year}`}>{yearTitle}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild><Link to={`/university/${year}/${term}`}>{termTitle}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{subjectTitle}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              {subjectTitle}
            </h1>
            {subjectData && (
              <p className="text-muted-foreground max-w-3xl">
                {subjectData.description[language]}
              </p>
            )}
          </div>

          <Tabs defaultValue="lectures" className="w-full mt-8" dir={isRTL ? 'rtl' : 'ltr'}>
            <TabsList className="grid w-full md:w-auto grid-cols-3 mb-8 h-12">
              <TabsTrigger value="lectures" className="text-base h-full">{t('tabs.lectures')}</TabsTrigger>
              <TabsTrigger value="sections" className="text-base h-full">{t('tabs.sections')}</TabsTrigger>
              <TabsTrigger value="assignments" className="text-base h-full">{t('tabs.assignments')}</TabsTrigger>
            </TabsList>

            <TabsContent value="lectures" className="space-y-6">
              {details.lectures.length > 0 ? (
                details.lectures.map(item => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardHeader className="bg-muted/30 border-b border-border">
                      <CardTitle className="text-xl flex items-center gap-3">
                        <Video className="w-5 h-5 text-primary" />
                        {item.title[language]}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2">
                        <div className="aspect-video bg-black rounded-lg overflow-hidden border border-border shadow-sm">
                          <iframe 
                            src={`https://www.youtube.com/embed/${item.videoId}`} 
                            title={item.title[language]}
                            className="w-full h-full"
                            allowFullScreen
                          />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center items-center lg:items-start p-4 bg-muted/20 rounded-xl border border-border/50">
                        <div className="w-full space-y-4">
                          <Button className="w-full h-12 text-base" variant="default">
                            <FileDown className={isRTL ? 'ml-2 w-5 h-5' : 'mr-2 w-5 h-5'} />
                            {t('actions.download_pdf')}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <EmptyState t={t} />
              )}
            </TabsContent>

            <TabsContent value="sections" className="space-y-6">
              {details.sections.length > 0 ? (
                details.sections.map(item => (
                  <Card key={item.id} className="overflow-hidden">
                    <CardHeader className="bg-muted/30 border-b border-border">
                      <CardTitle className="text-xl flex items-center gap-3">
                        <Video className="w-5 h-5 text-secondary-foreground" />
                        {item.title[language]}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2">
                        <div className="aspect-video bg-black rounded-lg overflow-hidden border border-border shadow-sm">
                          <iframe 
                            src={`https://www.youtube.com/embed/${item.videoId}`} 
                            title={item.title[language]}
                            className="w-full h-full"
                            allowFullScreen
                          />
                        </div>
                      </div>
                      <div className="flex flex-col justify-center items-center lg:items-start p-4 bg-muted/20 rounded-xl border border-border/50">
                        <div className="w-full space-y-4">
                          <Button className="w-full h-12 text-base" variant="outline">
                            <FileDown className={isRTL ? 'ml-2 w-5 h-5' : 'mr-2 w-5 h-5'} />
                            {t('actions.download_pdf')}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <EmptyState t={t} />
              )}
            </TabsContent>

            <TabsContent value="assignments" className="space-y-6">
              {details.assignments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {details.assignments.map(item => (
                    <Card key={item.id} className="flex flex-col">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-xl mb-2">{item.title[language]}</CardTitle>
                        <div className="flex items-center text-sm font-medium text-destructive bg-destructive/10 w-fit px-3 py-1 rounded-full">
                          <CalendarClock className={isRTL ? 'ml-2 w-4 h-4' : 'mr-2 w-4 h-4'} />
                          {t('content.deadline')}: {new Date(item.deadline).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-muted-foreground mb-6 flex-1">
                          {item.description[language]}
                        </p>
                        <Button className="w-full h-12 text-base shadow-sm">
                          <UploadCloud className={isRTL ? 'ml-2 w-5 h-5' : 'mr-2 w-5 h-5'} />
                          {t('actions.upload_assignment')}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <EmptyState t={t} />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </>
  );
};

const EmptyState = ({ t }) => (
  <Card className="bg-muted/30 border-dashed">
    <CardContent className="flex flex-col items-center justify-center py-20 text-center">
      <div className="p-4 bg-muted rounded-full mb-4">
        <Video className="w-8 h-8 text-muted-foreground/50" />
      </div>
      <p className="text-lg text-muted-foreground font-medium">{t('content.no_content')}</p>
    </CardContent>
  </Card>
);

export default SubjectDetailPage;