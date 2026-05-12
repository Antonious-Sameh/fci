import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { 
  LayoutDashboard, GraduationCap, BookOpen, Bookmark, Shield, Briefcase, Building2, ChevronLeft, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Sidebar = ({ isOpen, onClose }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const { t, language } = useLanguage();
  const { isAdmin } = useAuth();
  const location = useLocation();
  const isRTL = language === 'ar';

  const navigationItems = [
    { icon: LayoutDashboard, label: t('sidebar.dashboard'), path: '/' },
    { icon: GraduationCap, label: t('sidebar.universities'), path: '/university' },
    { icon: BookOpen, label: t('sidebar.courses'), path: '/courses' },
    { icon: Bookmark, label: t('sidebar.my_courses'), path: '/my-courses' },
    { icon: Briefcase, label: t('sidebar.careers'), path: '/careers' },
    { icon: Building2, label: t('sidebar.departments'), path: '/departments' },
    ...(isAdmin ? [{ icon: Shield, label: t('sidebar.admin'), path: '/admin' }] : [])
  ];

  useEffect(() => {
    const handleResize = () => setIsExpanded(window.innerWidth >= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300" onClick={onClose} />}
      <aside className={cn("fixed top-0 h-screen bg-card border-r border-border z-50 transition-all duration-300 ease-in-out", isRTL ? "right-0 border-l border-r-0" : "left-0", isExpanded ? "w-64" : "w-20", isOpen ? "translate-x-0" : isRTL ? "translate-x-full md:translate-x-0" : "-translate-x-full md:translate-x-0")}>
        <div className="flex flex-col h-full">
          <div className={cn("flex items-center justify-between p-6 border-b border-border", !isExpanded && "justify-center")}>
            {isExpanded && <h1 className="text-xl font-bold text-foreground">Student Core</h1>}
            <button onClick={() => setIsExpanded(!isExpanded)} className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg hover:bg-accent transition-all duration-200">
              {isExpanded ? (isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />) : (isRTL ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />)}
            </button>
          </div>
          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
                return (
                  <li key={item.path}>
                    <Link to={item.path} onClick={() => window.innerWidth < 768 && onClose()} className={cn("flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200", isActive ? "bg-primary text-primary-foreground font-medium" : "text-foreground hover:bg-accent hover:text-accent-foreground", !isExpanded && "justify-center", isRTL && "flex-row-reverse")}>
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {isExpanded && <span className={cn("transition-opacity duration-200", isRTL ? "text-right" : "text-left")}>{item.label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;