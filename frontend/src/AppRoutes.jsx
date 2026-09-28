import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import LoadingPage from './pages/LoadingPage';
import DashboardPage from './pages/DashBoardPage';
import ProfilePage from './pages/ProfilePage';
import RecentRoomsPage from './pages/RecentroomsPage';

const LandingPage = lazy(() => import('./pages/LandingPage'));

export default function AppRoutes() {
	return (
			<Suspense fallback={<LoadingPage />}>
				<Routes>
					<Route path="/" element={<LandingPage />} />
					<Route path="/dashboard" element={<DashboardPage />} />
					<Route path="/profile" element={<ProfilePage />} />
					<Route path="/recentrooms" element={<RecentRoomsPage />}/>
				</Routes>
			</Suspense>
	);
}
