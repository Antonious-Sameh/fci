import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext.jsx';
import { useAuth } from '@/context/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { BookOpen, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function RegisterPage() {
  const { t, language } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleRoleChange = (value) => {
    setFormData(prev => ({ ...prev, role: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const result = register(formData.email, formData.password, formData.name, formData.role);
    
    setIsLoading(false);

    if (result.success) {
      navigate(formData.role === 'admin' ? '/admin' : '/courses');
    } else {
      setError(result.error || 'Registration failed.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background" dir={isRTL ? 'rtl' : 'ltr'}>
      <Helmet>
        <title>Register | Student Core</title>
      </Helmet>

      <div className="hidden md:flex flex-1 flex-col justify-center items-center p-8 bg-slate-900 text-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 max-w-md text-center space-y-6">
          <div className="mx-auto w-16 h-16 bg-primary/20 flex items-center justify-center rounded-2xl backdrop-blur-sm">
            <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white">Join Student Core</h1>
          <p className="text-lg text-slate-300">Create an account to access your courses, track your progress, and shape your future.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 md:px-24 lg:px-32 py-12">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="text-center md:text-start space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Create an Account</h2>
            <p className="text-muted-foreground">Please enter your details to register</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className="h-11 text-foreground"
                />
              </div>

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
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="h-11 text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input 
                  id="confirmPassword" 
                  name="confirmPassword" 
                  type="password" 
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="h-11 text-foreground"
                />
              </div>

              <div className="space-y-3 pt-2">
                <Label>{t('login.role')}</Label>
                <RadioGroup 
                  value={formData.role} 
                  onValueChange={handleRoleChange} 
                  className={cn("flex flex-col sm:flex-row gap-4", isRTL && "sm:flex-row-reverse")}
                >
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="student" id="role-student" className={cn(isRTL && "ml-2")} />
                    <Label htmlFor="role-student" className="cursor-pointer">{t('login.student')}</Label>
                  </div>
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <RadioGroupItem value="admin" id="role-admin" className={cn(isRTL && "ml-2")} />
                    <Label htmlFor="role-admin" className="cursor-pointer">{t('login.admin')}</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive font-medium">{error}</p>
            )}

            <Button type="submit" className="w-full h-11 text-base" disabled={isLoading}>
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Register'}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Log in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}