import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ThemeModeProvider } from './contexts/ThemeModeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { StatsProvider } from './contexts/StatsContext';
import { SocketProvider } from './contexts/SocketContext';
import { GameStateProvider } from './contexts/GameStateContext';
import { TimerProvider } from './contexts/TimerContext';
import { SoundProvider } from './contexts/SoundContext';
import { ToastProvider } from './contexts/ToastContext';
import Navbar from './components/layout/Navbar';
import Home from './components/pages/Home';
import Footer from './components/layout/Footer';
import Profile from './components/pages/Profile';
import Dashboard from './components/pages/Dashboard';
import LoginPage from './components/auth/LoginPage';
import SignupPage from './components/auth/SignupPage';
import CharacterCreation from './components/auth/CharacterCreation';
import Flashcards from './components/pages/Flashcards';
import Forum from './components/pages/Forum';
import Social from './components/pages/Social';
import AITutor from './components/pages/AITutor';
import Analytics from './components/pages/Analytics';
import StudyDungeon from './components/pages/StudyDungeon';
import DungeonPlay from './components/pages/DungeonPlay';
import LeaderboardPage from './components/pages/LeaderboardPage';
import Quests from './components/pages/Quests';
import Achievements from './components/pages/Achievements';
import QuizSystem from './components/features/QuizSystem';
import RewardsDashboard from './components/pages/RewardsDashboard';
import SettingsPage from './components/pages/SettingsPage';
import SubjectsPage from './components/pages/SubjectsPage';
import ShopPage from './components/pages/ShopPage';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { LoadingState } from './components/ui';

const withNavbar = (Page) => (
  <>
    <Navbar />
    <Page />
    <Footer />
  </>
);

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/auth",
      element: <Navigate to="/login" replace />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/login",
      element: <LoginPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/signup",
      element: <SignupPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/character-creation",
      element: (
        <CharacterCreationRoute>
          <CharacterCreation />
        </CharacterCreationRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/",
      element: <RootWelcomeRoute />, 
      errorElement: <ErrorPage />,
    },
    {
      path: "/dashboard",
      element: <ProtectedRoute>{withNavbar(Dashboard)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/student-dashboard",
      element: <ProtectedRoute>{withNavbar(Dashboard)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/teacher-dashboard",
      element: <ProtectedRoute>{withNavbar(Dashboard)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/dungeon",
      element: <ProtectedRoute>{withNavbar(StudyDungeon)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/study-dungeon",
      element: <ProtectedRoute>{withNavbar(StudyDungeon)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/dungeon/play",
      element: <ProtectedRoute>{withNavbar(DungeonPlay)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/study-dungeon/play",
      element: <ProtectedRoute>{withNavbar(DungeonPlay)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/leaderboard",
      element: <ProtectedRoute>{withNavbar(LeaderboardPage)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/ai-tutor",
      element: <ProtectedRoute>{withNavbar(AITutor)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/analytics",
      element: <ProtectedRoute>{withNavbar(Analytics)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/profile",
      element: <ProtectedRoute>{withNavbar(Profile)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/settings",
      element: <ProtectedRoute>{withNavbar(SettingsPage)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/subjects",
      element: <ProtectedRoute>{withNavbar(SubjectsPage)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/shop",
      element: <ProtectedRoute>{withNavbar(ShopPage)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/study-materials",
      element: <ProtectedRoute>{withNavbar(Dashboard)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/flashcards",
      element: <ProtectedRoute>{withNavbar(Flashcards)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/forum",
      element: <ProtectedRoute>{withNavbar(Forum)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/social",
      element: <ProtectedRoute>{withNavbar(Social)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/quests",
      element: <ProtectedRoute>{withNavbar(Quests)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/achievements",
      element: <ProtectedRoute>{withNavbar(Achievements)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/quiz",
      element: <ProtectedRoute>{withNavbar(QuizSystem)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/rewards",
      element: <ProtectedRoute>{withNavbar(RewardsDashboard)}</ProtectedRoute>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/admin",
      element: <AdminLogin />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/admin/dashboard",
      element: <AdminDashboard />,
      errorElement: <ErrorPage />,
    },
    {
      path: '*',
      element: <ErrorPage />,
    },
  ], {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  });

  return (
    <ThemeModeProvider>
      <SoundProvider>
        <ToastProvider>
          <AuthProvider>
            <GameStateProvider>
              <StatsProvider>
                <TimerProvider>
                  <SocketProvider>
                    <RouterProvider router={router} />
                  </SocketProvider>
                </TimerProvider>
              </StatsProvider>
            </GameStateProvider>
          </AuthProvider>
        </ToastProvider>
      </SoundProvider>
    </ThemeModeProvider>
  );
};


const RootWelcomeRoute = () => {
  const { user, loading } = useAuth();
  const lastPath = localStorage.getItem('nexora-last-path');
  const resumePath = lastPath && !['/', '/login', '/signup', '/auth', '/character-creation'].includes(lastPath) ? lastPath : null;

  if (loading) return <LoadingState message="Restoring your session..." minHeight="100vh" />;
  if (user) {
    return <Navigate to={resumePath || '/dashboard'} replace />;
  }
  return withNavbar(Home);
};

const CharacterCreationRoute = ({ children }) => {
  const { user, loading, isNewUser } = useAuth();

  if (loading) return <LoadingState message="Loading your session..." minHeight="100vh" />;
  if (!user) return <Navigate to="/login" replace />;
  if (!isNewUser) return <Navigate to="/" replace />;
  return children;
};

const ErrorPage = () => (
  <div style={{ textAlign: 'center', marginTop: '10vh' }}>
    <h1>404 - Page Not Found</h1>
    <p>The page you are looking for does not exist or an error occurred.</p>
    <a href="/">Go to Home</a>
  </div>
);

export default App;
