import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStores';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { SignupPage } from '@/pages/SignupPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { OnboardingPage } from '@/pages/OnboardingPage'
import { CaloriesPage } from '@/pages/CaloriesPage';


const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useAuthStore();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return children;
}

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/login' element={<LoginPage />} />
            <Route path='/signup' element={<SignupPage />} />
            <Route
                path="/onboarding"
                element={
                    <ProtectedRoute>
                        <OnboardingPage />
                    </ProtectedRoute>
                }
            />
            <Route path='/dashboard'
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/calories"
                element={
                    <ProtectedRoute>
                        <CaloriesPage />
                    </ProtectedRoute>
                }
            />
            <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
    );
}