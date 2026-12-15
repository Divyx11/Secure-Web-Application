import { useEffect, useState } from 'react'
import {
  ForgotPassword,
  Login,
  PasswordReset,
  Signup,
  ThemeProvider,
} from 'react-auth-system-kit'
import 'react-auth-system-kit/styles.css'

function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname)

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath)
    setPath(nextPath)
  }

  const handleSuccess = (response) => {
    console.log('Authentication successful:', response)
  }

  const handleError = (error) => {
    console.error('Authentication failed:', error)
  }

  const commonProps = {
    onNavigate: navigate,
    onSuccess: handleSuccess,
    onError: handleError,
    showThemeToggle: true,
  }

  const authPage = {
    '/signup': (
      <Signup
        {...commonProps}
        apiEndpoint="/api/signup"
        redirectPath="/dashboard"
        showLoginLink
        loginPath="/login"
      />
    ),
    '/forgot-password': (
      <ForgotPassword
        {...commonProps}
        apiEndpoint="/api/forgot-password"
        showLoginLink
        loginPath="/login"
      />
    ),
    '/reset-password': (
      <PasswordReset
        {...commonProps}
        apiEndpoint="/api/reset-password"
        redirectPath="/login"
      />
    ),
  }

  return (
    <ThemeProvider defaultTheme="light">
      {authPage[path] ?? (
        <Login
          {...commonProps}
          apiEndpoint="/api/login"
          redirectPath="/dashboard"
          showForgotPassword
          forgotPasswordPath="/forgot-password"
          showSignupLink
          signupPath="/signup"
        />
      )}
    </ThemeProvider>
  )
}

export default App
