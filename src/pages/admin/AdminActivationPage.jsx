import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useCourses } from '@/context/CoursesContext.jsx';
import AdminLayout from '@/components/layouts/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function AdminActivationPage() {
  const { t, language } = useLanguage();
  const { courses, codes, generateCodes } = useCourses();
  const isRTL = language === 'ar';

  const [selectedCourse, setSelectedCourse] = useState('');
  const [quantity, setQuantity] = useState(10);
  const [filter, setFilter] = useState('all');

  const handleGenerate = () => {
    if (!selectedCourse) {
      toast.error('Please select a course');
      return;
    }
    generateCodes(selectedCourse, parseInt(quantity));
    toast.success(`Generated ${quantity} codes successfully`);
  };

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.success('Code copied to clipboard');
  };

  const filteredCodes = codes.filter(c => {
    if (filter === 'all') return true;
    return c.status === filter;
  });

  return (
    <AdminLayout>
      <Helmet><title>{t('admin_sidebar.activation')} | Admin</title></Helmet>
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <h1 className="text-3xl font-bold tracking-tight">{t('admin_sidebar.activation')}</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1 h-fit">
            <CardHeader>
              <CardTitle>{t('admin.generate_codes')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>{t('admin.course')}</Label>
                <Select value={selectedCourse} onValueChange={setSelectedCourse} dir={isRTL ? 'rtl' : 'ltr'}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map(c => (
                      <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('admin.quantity')}</Label>
                <Input type="number" min="1" max="100" value={quantity} onChange={e => setQuantity(e.target.value)} className="text-foreground" />
              </div>
              <Button className="w-full" onClick={handleGenerate}>{t('admin.generate')}</Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t('admin.track_codes')}</CardTitle>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Codes</SelectItem>
                  <SelectItem value="unused">Unused</SelectItem>
                  <SelectItem value="used">Used</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className={cn(isRTL && "text-right")}>Code</TableHead>
                      <TableHead className={cn(isRTL && "text-right")}>{t('admin.course')}</TableHead>
                      <TableHead className={cn(isRTL && "text-right")}>{t('admin.status')}</TableHead>
                      <TableHead className={cn(isRTL && "text-right")}>{t('admin.used_by')}</TableHead>
                      <TableHead className={cn(isRTL && "text-right")}>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCodes.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">No codes found</TableCell>
                      </TableRow>
                    ) : (
                      filteredCodes.map((code, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-mono text-sm font-medium">{code.code}</TableCell>
                          <TableCell>{code.courseName}</TableCell>
                          <TableCell>
                            <Badge variant={code.status === 'used' ? 'default' : 'outline'}>
                              {code.status === 'used' ? t('course_status.active') : t('admin.unused')}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">{code.usedBy || '-'}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => handleCopy(code.code)}>
                              <Copy className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}