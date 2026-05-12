import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useCourses } from '@/context/CoursesContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import DashboardLayout from '@/components/layouts/DashboardLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Lock, CheckCircle2, Clock, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function CoursesPage() {
  const { t, language } = useLanguage();
  const { courses, courseStatuses, activateCourse, requestCourse } = useCourses();
  const { user } = useAuth();
  const isRTL = language === 'ar';
  
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [code, setCode] = useState('');

  const handleActivate = () => {
    if (activateCourse(selectedCourse.id, code)) {
      toast.success(t('courses.success'));
      setSelectedCourse(null);
      setCode('');
    } else {
      toast.error(t('courses.error'));
    }
  };

  const handleRequest = () => {
    if (requestCourse(selectedCourse.id)) {
      toast.success(t('courses.request_success'));
      setSelectedCourse(null);
    }
  };

  return (
    <DashboardLayout>
      <Helmet><title>{t('courses.title')} | Student Core</title></Helmet>
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <h1 className="text-3xl font-bold">{t('courses.title')}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => {
            const status = courseStatuses[course.id] || 'locked';
            const isActive = status === 'active';
            const isPending = status === 'pending';

            return (
              <Card key={course.id} className="flex flex-col border-border transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    {isActive ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-0 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {t('course_status.active')}
                      </Badge>
                    ) : isPending ? (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {t('course_status.pending')}
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-muted-foreground flex items-center gap-1">
                        <Lock className="w-3 h-3" /> {t('course_status.locked')}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="mt-4 text-xl">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <CardDescription className="mb-6 flex-1 text-base">{course.description}</CardDescription>
                  <Button 
                    variant={isActive ? "secondary" : isPending ? "outline" : "default"} 
                    className="w-full mt-auto"
                    onClick={() => !isActive && !isPending && setSelectedCourse(course)}
                    disabled={isActive || isPending}
                  >
                    {isActive ? t('course_status.active') : isPending ? t('course_status.awaiting_approval') : t('course_status.activate')}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Dialog open={!!selectedCourse} onOpenChange={(open) => !open && setSelectedCourse(null)}>
        <DialogContent dir={isRTL ? 'rtl' : 'ltr'}>
          <DialogHeader>
            <DialogTitle>{t('courses.activate')} - {selectedCourse?.title}</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="code" className="mt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="code">{t('courses.enter_code')}</TabsTrigger>
              <TabsTrigger value="whatsapp">{t('courses.request_whatsapp')}</TabsTrigger>
            </TabsList>
            <TabsContent value="code" className="space-y-4 mt-4">
              <Input 
                placeholder={t('courses.code_placeholder')} 
                value={code} 
                onChange={(e) => setCode(e.target.value)} 
                className="text-foreground"
              />
              <Button className="w-full" onClick={handleActivate}>{t('courses.submit')}</Button>
            </TabsContent>
            <TabsContent value="whatsapp" className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">Submit a request to the administration for course activation.</p>
              <div className="flex flex-col gap-2">
                <Button className="w-full" onClick={handleRequest}>
                  Submit Request Internally
                </Button>
                <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50" asChild>
                  <a href={`https://wa.me/?text=I%20want%20to%20subscribe%20to%20${selectedCourse?.title}.%20My%20email%20is%20${user?.email}`} target="_blank" rel="noreferrer">
                    {t('courses.request_whatsapp')}
                  </a>
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}