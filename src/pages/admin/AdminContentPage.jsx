import React from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import AdminLayout from '@/components/layouts/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Briefcase, Building2, Map } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminContentPage() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';

  const sections = [
    { title: t('admin.manage_careers'), icon: Briefcase },
    { title: t('admin.manage_departments'), icon: Building2 },
    { title: t('admin.manage_roadmaps'), icon: Map },
  ];

  return (
    <AdminLayout>
      <Helmet><title>{t('admin_sidebar.content')} | Admin</title></Helmet>
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <h1 className="text-3xl font-bold tracking-tight">{t('admin.content_management')}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section, idx) => (
            <Card key={idx} className="flex flex-col h-full hover:border-primary/50 transition-colors">
              <CardHeader className="flex-1 text-center">
                <div className="mx-auto p-4 rounded-full bg-primary/10 text-primary mb-4 w-fit">
                  <section.icon className="h-8 w-8" />
                </div>
                <CardTitle>{section.title}</CardTitle>
              </CardHeader>
              <CardContent className="mt-auto">
                <Button className="w-full" variant="outline">{t('actions.edit')}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}