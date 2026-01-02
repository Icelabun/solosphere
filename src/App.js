import React, { useState, useMemo } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { StatsProvider } from './contexts/StatsContext';
import { SocketProvider } from './contexts/SocketContext';
import { GameStateProvider } from './contexts/GameStateContext';
import { TimerProvider } from './contexts/TimerContext';
import { SoundProvider } from './contexts/SoundContext';
import Navbar from './components/layout/Navbar';
import Profile from './components/pages/Profile';
import Dashboard from './components/pages/Dashboard';
import AuthForm from './components/auth/AuthForm';
import CharacterCreation from './components/auth/CharacterCreation';
import Flashcards from './components/pages/Flashcards';
import Forum from './components/pages/Forum';
import Social from './components/pages/Social';
import AITutor from './components/pages/AITutor';
import Analytics from './components/pages/Analytics';
import StudyDungeon from './components/pages/StudyDungeon';
import Quests from './components/pages/Quests';
import Achievements from './components/pages/Achievements';
import QuizSystem from './components/features/QuizSystem';
import RewardsDashboard from './components/pages/RewardsDashboard';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

const App = () => {
  const [mode, setMode] = useState('dark');
  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: { main: '#4CAAFF' },
      secondary: { main: '#FF4C4C' },
    },
  }), [mode]);
  const toggleTheme = () => setMode(prev => (prev === 'dark' ? 'light' : 'dark'));

  const router = createBrowserRouter([
    {
      path: "/auth",
      element: <AuthForm />,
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
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Profile />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/dashboard",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Dashboard />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/student-dashboard",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Dashboard />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/teacher-dashboard",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Dashboard />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    // Add all navigation/menu routes as placeholders
    {
      path: "/study-dungeon",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <StudyDungeon />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/ai-tutor",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <AITutor />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/analytics",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Analytics />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/profile",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Profile />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/study-materials",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Dashboard />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/flashcards",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Flashcards />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/forum",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Forum />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/social",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Social />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/quests",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Quests />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/achievements",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <Achievements />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/quiz",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <QuizSystem />
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
    },
    {
      path: "/rewards",
      element: (
        <PrivateRoute>
          <Navbar theme={theme} toggleTheme={toggleTheme} themeMode={mode} />
          <RewardsDashboard />
        </PrivateRoute>
      ),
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
    // Catch-all route for 404s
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
    <ThemeProvider theme={theme}>
<<<<<<< HEAD
      <SoundProvider>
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
      </SoundProvider>
=======
      <CssBaseline />
      <AuthProvider>
        <StatsProvider>
          <Router>
            <div className="App" style={{ backgroundColor: theme.palette.background.default, minHeight: '100vh' }}>
              <Routes>
                <Route path="/auth" element={<AuthForm />} />
                <Route
                  path="/character-creation"
                  element={
                    <CharacterCreationRoute>
                      <CharacterCreation />
                    </CharacterCreationRoute>
                  }
                />
                <Route
                  path="/"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Profile />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Dashboard />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/study-dungeon"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <StudyDungeon />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/study-materials"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <StudyMaterials />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/flashcards"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Flashcards />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/forum"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Forum />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/social"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Social />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/ai-tutor"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <AiTutor />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/analytics"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Analytics />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/rank-assessment"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <RankAssessment />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/quests"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <PlaceholderComponent title="Quests" />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/achievements"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Achievements />
                      </>
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <PrivateRoute>
                      <>
                        <Navbar />
                        <Profile />
                      </>
                    </PrivateRoute>
                  }
                />
              </Routes>
            </div>
          </Router>
        </StatsProvider>
      </AuthProvider>
>>>>>>> b6e53f87778affd0e9d2789932b0258f678d9ac7
    </ThemeProvider>
  );
};

// PrivateRoute: Protects routes for authenticated users
const PrivateRoute = ({ children }) => {
  const { user, loading, isNewUser } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (isNewUser) return <Navigate to="/character-creation" />;
  return children;
};

// CharacterCreationRoute: Redirects new users to character creation
const CharacterCreationRoute = ({ children }) => {
  const { user, loading, isNewUser } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (!isNewUser) return <Navigate to="/" />;
  return children;
};

// Add a simple custom error page
const ErrorPage = () => (
  <div style={{ textAlign: 'center', marginTop: '10vh' }}>
    <h1>404 - Page Not Found</h1>
    <p>The page you are looking for does not exist or an error occurred.</p>
    <a href="/">Go to Home</a>
  </div>
);

export default App;
