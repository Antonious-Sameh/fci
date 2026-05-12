import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpen, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const { t, language } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError(t('login.error_empty'));
      return;
    }
    
    setIsLoading(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = login(formData.email, formData.password);
    
    setIsLoading(false);

    if (result.success) {
      // AuthContext sets user, we just need to navigate based on role
      // We can get the role from localStorage since it was just set
      const session = JSON.parse(localStorage.getItem('aura_click_session'));
      navigate(session?.role === 'admin' ? '/admin' : '/courses');
    } else {
      setError(result.error || 'Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
      <Helmet>
        <title>{t('login.submit')} | Student Core</title>
      </Helmet>

      <div className="hidden md:flex flex-1 flex-col justify-center items-center p-8 bg-slate-900 text-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-md text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-primary/20 flex items-center justify-center rounded-2xl backdrop-blur-sm">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">Student Core Platform</h1>
          <p className="text-lg text-slate-300">Empowering education through seamless digital experiences. Access your courses, track your progress, and shape your future.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 md:px-24 lg:px-32 py-12">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="text-center md:text-start space-y-2">
            <h2 className="text-3xl font-bold text-foreground">{t('login.title')}</h2>
            <p className="text-muted-foreground">{t('login.subtitle')}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">{t('login.email')}</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  placeholder={t('login.email_placeholder')}
                  value={formData.email}
                  onChange={handleChange}
                  className="h-11 text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{t('login.password')}</Label>
                <Input 
                  id="password" 
                  name="password" 
                  type="password" 
                  placeholder={t('login.password_placeholder')}
                  value={formData.password}
                  onChange={handleChange}
                  className="h-11 text-foreground"
                />
              </div>

              <div className="flex items-center space-x-2 space-x-reverse pt-2">
                <Checkbox id="remember" className={cn(isRTL && "ml-2")} />
                <Label htmlFor="remember" className="text-sm font-medium leading-none cursor-pointer">
                  {t('login.remember')}
                </Label>
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive font-medium">{error}</p>
            )}

            <Button type="submit" className="w-full h-11 text-base" disabled={isLoading}>
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : t('login.submit')}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account? <Link to="/register" className="text-primary hover:underline font-medium">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}