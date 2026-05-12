import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useCourses } from '@/context/CoursesContext.jsx';
import AdminLayout from '@/components/layouts/AdminLayout.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function AdminRequestsPage() {
  const { t, language } = useLanguage();
  const { requests, updateRequestStatus } = useCourses();
  const isRTL = language === 'ar';

  const [filter, setFilter] = useState('all');

  const handleAction = (id, action) => {
    if (window.confirm(`Are you sure you want to ${action} this request?`)) {
      updateRequestStatus(id, action);
      toast.success(`Request ${action} successfully.`);
    }
  };

  const filteredRequests = requests.filter(r => {
    if (filter === 'all') return true;
    return r.status === filter;
  });

  return (
    <AdminLayout>
      <Helmet><title>{t('admin_sidebar.requests')} | Admin</title></Helmet>
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold tracking-tight">{t('admin_sidebar.requests')}</h1>
          <Select value={filter} onValueChange={setFilter} dir={isRTL ? 'rtl' : 'ltr'}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('admin.filter_all')}</SelectItem>
              <SelectItem value="pending">{t('admin.filter_pending')}</SelectItem>
              <SelectItem value="approved">{t('admin.filter_approved')}</SelectItem>
              <SelectItem value="rejected">{t('admin.filter_rejected')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="border rounded-xl bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.name')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.course')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.request_date')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.status')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">No requests found</TableCell>
                  </TableRow>
                ) : (
                  filteredRequests.map(req => (
                    <TableRow key={req.id}>
                      <TableCell>
                        <div className="font-medium">{req.userName}</div>
                        <div className="text-xs text-muted-foreground">{req.userEmail}</div>
                      </TableCell>
                      <TableCell>{req.courseName}</TableCell>
                      <TableCell>{new Date(req.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant={req.status === 'pending' ? 'secondary' : req.status === 'approved' ? 'default' : 'destructive'}>
                          {t(`admin.filter_${req.status}`)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {req.status === 'pending' ? (
                          <div className="flex items-center gap-2">
                            <Button size="sm" onClick={() => handleAction(req.id, 'approved')} className="bg-emerald-600 hover:bg-emerald-700">
                              <Check className="h-4 w-4 mr-1" />
                              {t('admin.approve')}
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleAction(req.id, 'rejected')}>
                              <X className="h-4 w-4 mr-1" />
                              {t('admin.reject')}
                            </Button>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}