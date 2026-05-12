import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext.jsx';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { useCourses } from '@/context/CoursesContext.jsx';
import { mockSubjects, mockCareers } from '@/data/mockData.js';
import { Search, Sun, Moon, Menu, Globe, LogOut, BookOpen, Briefcase, GraduationCap } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import NotificationBell from '@/components/NotificationBell.jsx';
import { cn } from '@/lib/utils';

const Topbar = ({ onMenuClick }) => {
  const { theme, toggleTheme } = useTheme();
  const { t, language, changeLanguage } = useLanguage();
  const { user, logout } = useAuth();
  const { courses } = useCourses();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = [];

    courses.forEach(c => {
      if (c.title.toLowerCase().includes(query)) {
        results.push({ id: c.id, title: c.title, type: 'Course', icon: BookOpen, path: '/courses' });
      }
    });

    mockSubjects.forEach(s => {
      if (s.name.toLowerCase().includes(query)) {
        results.push({ id: s.id, title: s.name, type: 'Subject', icon: GraduationCap, path: '/university' });
      }
    });

    mockCareers.forEach(c => {
      if (c.name.toLowerCase().includes(query)) {
        results.push({ id: c.id, title: c.name, type: 'Career', icon: Briefcase, path: '/careers' });
      }
    });

    setSearchResults(results.slice(0, 5));
    setIsSearchOpen(true);
  }, [searchQuery, courses]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleResultClick = (path) => {
    navigate(path);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-4 md:px-6">
        <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick} aria-label={t('topbar.menu')}>
          <Menu className="h-5 w-5" />
        </Button>

        <div className={cn("flex flex-1 items-center gap-4", isRTL ? "flex-row-reverse" : "flex-row")}>
          <div className="relative flex-1 max-w-md hidden sm:block" ref={searchRef}>
            <Search className={cn("absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground", isRTL ? "right-3" : "left-3")} />
            <Input 
              type="search" 
              placeholder={t('topbar.search')} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setIsSearchOpen(true)}
              className={cn("w-full bg-muted/50 border-0 focus-visible:ring-1", isRTL ? "pr-10 text-right" : "pl-10")} 
            />
            {isSearchOpen && searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-lg overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <ul className="py-1">
                    {searchResults.map((res, idx) => (
                      <li key={idx}>
                        <button 
                          onClick={() => handleResultClick(res.path)}
                          className="w-full text-left px-4 py-2 hover:bg-muted flex items-center gap-3 transition-colors"
                        >
                          <res.icon className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <div className="text-sm font-medium text-foreground">{res.title}</div>
                            <div className="text-xs text-muted-foreground">{res.type}</div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="p-4 text-sm text-muted-foreground text-center">No results found</div>
                )}
              </div>
            )}
          </div>

          <div className={cn("flex items-center gap-2 ml-auto", isRTL ? "flex-row-reverse mr-auto ml-0" : "flex-row")}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={t('topbar.language')}>
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align={isRTL ? "start" : "end"}>
                <DropdownMenuItem onClick={() => changeLanguage('en')} className={cn(language === 'en' && "bg-accent")}>{t('language.en')}</DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeLanguage('ar')} className={cn(language === 'ar' && "bg-accent")}>{t('language.ar')}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={t('topbar.theme')}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>

            <NotificationBell />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full ml-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                      {user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">{user?.name || t('topbar.user')}</p>
                    <p className="w-[200px] truncate text-sm text-muted-foreground">{user?.email}</p>
                    <p className="text-xs uppercase tracking-wider text-primary mt-1 font-semibold">{user?.role}</p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>{t('topbar.logout')}</span>
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                  <AlertDialogContent dir={isRTL ? 'rtl' : 'ltr'}>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t('logout.confirm_title')}</AlertDialogTitle>
                      <AlertDialogDescription>
                        {t('logout.confirm_desc')}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className={cn(isRTL && "sm:flex-row-reverse sm:justify-start gap-2")}>
                      <AlertDialogCancel>{t('logout.cancel')}</AlertDialogCancel>
                      <AlertDialogAction onClick={handleLogout} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        {t('logout.confirm')}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;