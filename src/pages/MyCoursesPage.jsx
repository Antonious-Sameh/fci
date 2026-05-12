import React from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useCourses } from '@/context/CoursesContext.jsx';
import DashboardLayout from '@/components/layouts/DashboardLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MyCoursesPage() {
  const { t, language } = useLanguage();
  const { courses, courseStatuses } = useCourses();
  const navigate = useNavigate();
  const isRTL = language === 'ar';
  
  // Show both active and pending courses
  const myCourses = courses.filter(c => courseStatuses[c.id] === 'active' || courseStatuses[c.id] === 'pending');

  return (
    <DashboardLayout>
      <Helmet><title>{t('courses.my_courses')} | Student Core</title></Helmet>
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <h1 className="text-3xl font-bold tracking-tight">{t('courses.my_courses')}</h1>
        
        {myCourses.length === 0 ? (
          <Card className="bg-muted/30 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-lg text-muted-foreground mb-4">{t('courses.no_courses')}</p>
              <Button onClick={() => navigate('/courses')}>{t('courses.browse')}</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myCourses.map(course => {
              const isActive = courseStatuses[course.id] === 'active';
              
              return (
                <Link to={isActive ? `/my-courses/${course.id}` : '#'} key={course.id} className={cn(!isActive && "cursor-default pointer-events-none")}>
                  <Card className={cn("h-full transition-all duration-300", isActive ? "hover:-translate-y-1 hover:shadow-lg" : "opacity-80")}>
                    <CardHeader>
                      <div className="flex justify-between items-start mb-4">
                        <div className={cn("p-3 w-fit rounded-xl", isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                          {isActive ? <PlayCircle className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                        </div>
                        {!isActive && (
                          <Badge variant="secondary">{t('course_status.awaiting_approval')}</Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {isActive ? (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{t('courses.progress')}</span>
                            <span className="text-muted-foreground">45%</span>
                          </div>
                          <Progress value={45} className="h-2" />
                        </div>
                      ) : (
                        <CardDescription>
                          Your request is being reviewed by the administration.
                        </CardDescription>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}