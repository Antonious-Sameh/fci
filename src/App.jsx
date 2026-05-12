import React from 'react';
import { Route, Routes, BrowserRouter as Router, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext.jsx';
import { LanguageProvider } from '@/context/LanguageContext.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';
import { CoursesProvider } from '@/context/CoursesContext.jsx';
import { NotificationsProvider } from '@/context/NotificationsContext.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import { Toaster } from '@/components/ui/sonner';

// Layouts
import DashboardLayout from '@/components/layouts/DashboardLayout.jsx';

// Pages
import LoginPage from '@/pages/LoginPage.jsx';
import RegisterPage from '@/pages/RegisterPage.jsx';
import HomePage from '@/pages/HomePage.jsx';
import UniversityPage from '@/pages/UniversityPage.jsx';
import TermsPage from '@/pages/TermsPage.jsx';
import SubjectsListPage from '@/pages/SubjectsListPage.jsx';
import SubjectDetailPage from '@/pages/SubjectDetailPage.jsx';
import CoursesPage from '@/pages/CoursesPage.jsx';
import MyCoursesPage from '@/pages/MyCoursesPage.jsx';

// New Pages (Step 1 Fixes)
import CareersPage from '@/pages/CareersPage.jsx';
import CareerDetailPage from '@/pages/CareerDetailPage.jsx';
import DepartmentsPage from '@/pages/DepartmentsPage.jsx';
import DepartmentDetailPage from '@/pages/DepartmentDetailPage.jsx';
import CourseContentPage from '@/pages/CourseContentPage.jsx';

// Admin Pages
import AdminOverviewPage from '@/pages/admin/AdminOverviewPage.jsx';
import AdminUsersPage from '@/pages/admin/AdminUsersPage.jsx';
import AdminCoursesPage from '@/pages/admin/AdminCoursesPage.jsx';
import AdminActivationPage from '@/pages/admin/AdminActivationPage.jsx';
import AdminRequestsPage from '@/pages/admin/AdminRequestsPage.jsx';
import AdminContentPage from '@/pages/admin/AdminContentPage.jsx';

function App() {
  return (
    <AuthProvider>
      <CoursesProvider>
        <NotificationsProvider>
          <ThemeProvider>
            <LanguageProvider>
              <Router>
                <ScrollToTop />
                <Routes>
                  {/* Public Routes */}
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />

                  {/* Student Routes */}
                  <Route path="/" element={<ProtectedRoute requiredRole="student"><HomePage /></ProtectedRoute>} />
                  <Route path="/university" element={<ProtectedRoute requiredRole="student"><UniversityPage /></ProtectedRoute>} />
                  <Route path="/university/:year" element={<ProtectedRoute requiredRole="student"><TermsPage /></ProtectedRoute>} />
                  <Route path="/university/:year/:term" element={<ProtectedRoute requiredRole="student"><SubjectsListPage /></ProtectedRoute>} />
                  <Route path="/university/:year/:term/:subject" element={<ProtectedRoute requiredRole="student"><SubjectDetailPage /></ProtectedRoute>} />
                  
                  <Route path="/courses" element={<ProtectedRoute requiredRole="student"><CoursesPage /></ProtectedRoute>} />
                  <Route path="/my-courses" element={<ProtectedRoute requiredRole="student"><MyCoursesPage /></ProtectedRoute>} />
                  
                  {/* Fixed Routes Instead of Placeholders */}
                  <Route path="/my-courses/:courseId" element={<ProtectedRoute requiredRole="student"><CourseContentPage /></ProtectedRoute>} />
                  <Route path="/careers" element={<ProtectedRoute requiredRole="student"><CareersPage /></ProtectedRoute>} />
                  <Route path="/careers/:careerPath" element={<ProtectedRoute requiredRole="student"><CareerDetailPage /></ProtectedRoute>} />
                  <Route path="/departments" element={<ProtectedRoute requiredRole="student"><DepartmentsPage /></ProtectedRoute>} />
                  <Route path="/departments/:departmentId" element={<ProtectedRoute requiredRole="student"><DepartmentDetailPage /></ProtectedRoute>} />
                  
                  {/* Admin Routes */}
                  <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminOverviewPage /></ProtectedRoute>} />
                  <Route path="/admin/users" element={<ProtectedRoute requiredRole="admin"><AdminUsersPage /></ProtectedRoute>} />
                  <Route path="/admin/courses" element={<ProtectedRoute requiredRole="admin"><AdminCoursesPage /></ProtectedRoute>} />
                  <Route path="/admin/activation" element={<ProtectedRoute requiredRole="admin"><AdminActivationPage /></ProtectedRoute>} />
                  <Route path="/admin/requests" element={<ProtectedRoute requiredRole="admin"><AdminRequestsPage /></ProtectedRoute>} />
                  <Route path="/admin/content" element={<ProtectedRoute requiredRole="admin"><AdminContentPage /></ProtectedRoute>} />
                  
                  {/* Catch-all */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                <Toaster />
              </Router>
            </LanguageProvider>
          </ThemeProvider>
        </NotificationsProvider>
      </CoursesProvider>
    </AuthProvider>
  );
}

export default App;