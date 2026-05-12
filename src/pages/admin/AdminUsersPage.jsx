import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLanguage } from '@/context/LanguageContext.jsx';
import AdminLayout from '@/components/layouts/AdminLayout.jsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Ban, Trash2, Eye } from 'lucide-react';
import { mockUsers } from '@/data/mockUsers.js';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function AdminUsersPage() {
  const { t, language } = useLanguage();
  const isRTL = language === 'ar';
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const registered = localStorage.getItem('registered_users');
    const parsedRegistered = registered ? JSON.parse(registered) : [];
    
    const allUsers = [...mockUsers, ...parsedRegistered].map((u, i) => ({
      ...u,
      id: `u${i}`,
      status: u.status || 'Active',
      date: new Date().toISOString()
    }));
    
    setUsers(allUsers);
  }, []);

  const handleBlock = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'Blocked' ? 'Active' : 'Blocked' } : u));
    toast.success('User status updated');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
      toast.success('User deleted successfully');
    }
  };

  return (
    <AdminLayout>
      <Helmet><title>{t('admin.users')} | Admin</title></Helmet>
      <div className="space-y-6" dir={isRTL ? 'rtl' : 'ltr'}>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('admin.users')}</h1>
          <p className="text-muted-foreground mt-2">{t('admin.users_desc')}</p>
        </div>
        
        <div className="border rounded-xl bg-card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.name')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.email')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>Role</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.status')}</TableHead>
                  <TableHead className={cn(isRTL && "text-right")}>{t('admin.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map(user => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell className="capitalize">{user.role}</TableCell>
                    <TableCell>
                      <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => toast.info('View user details coming soon')}>
                            <Eye className="mr-2 h-4 w-4" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleBlock(user.id)}>
                            <Ban className="mr-2 h-4 w-4" /> {user.status === 'Blocked' ? 'Unblock' : 'Block'}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(user.id)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}