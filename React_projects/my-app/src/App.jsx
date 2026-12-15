import './App.css'
import { Footer } from './components/Footer'
import Dashboard from './components/Dashboard';
import { NavBar } from './components/Navbar';
import { ForgotPassword, Login, PasswordReset, Signup, ThemeProvider } from 'react-auth-system-kit';
import { Route, Routes, useNavigate } from 'react-router';
import 'react-auth-system-kit/styles.css';

function App() {
  const navigate = useNavigate();
  const authProps = {
    onNavigate: navigate,
    onSuccess: (response) => console.log('Authentication successful:', response),
    onError: (error) => console.error('Authentication failed:', error),
    showThemeToggle: true,
  };

  return (
    <ThemeProvider defaultTheme="light">
      <NavBar />
      <Routes>
        <Route
          path="/login"
          element={
            <Login
              {...authProps}
              apiEndpoint="/api/login"
              redirectPath="/dashboard"
              showForgotPassword
              forgotPasswordPath="/forgot-password"
              showSignupLink
              signupPath="/register"
            />
          }
        />
        <Route
          path="/register"
          element={
            <Signup
              {...authProps}
              apiEndpoint="/api/signup"
              redirectPath="/dashboard"
              showLoginLink
              loginPath="/login"
            />
          }
        />
        <Route
          path="/forgot-password"
          element={
            <ForgotPassword
              {...authProps}
              apiEndpoint="/api/forgot-password"
              showLoginLink
              loginPath="/login"
            />
          }
        />
        <Route
          path="/reset-password"
          element={
            <PasswordReset
              {...authProps}
              apiEndpoint="/api/reset-password"
              redirectPath="/login"
            />
          }
        />
        <Route path='/dashboard' element={<Dashboard />} />
      </Routes>
      <Footer />
    </ThemeProvider>
  )
}

export default App
