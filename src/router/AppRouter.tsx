import { Routes, Route } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));

function LoadingFallback() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <LoadingSpinner size="lg" text="Loading page..." className="h-full" />
        </div>
    );
}

export function AppRouter() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path=":username" element={<ProfilePage />} />
                <Route path="*" element={<HomePage />} />
            </Routes>
        </Suspense>
    );
}

export default AppRouter;
