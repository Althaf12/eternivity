import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Profile from './pages/Profile/Profile'
import ResetPassword from './pages/ResetPassword/ResetPassword'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import VerifyOtp from './pages/VerifyOtp/VerifyOtp'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy'
import Terms from './pages/Terms/Terms'
import CookiePolicy from './pages/CookiePolicy/CookiePolicy'
import RefundPolicy from './pages/RefundPolicy/RefundPolicy'
import SafeUsage from './pages/SafeUsage/SafeUsage'
import ExpenseTracker from './pages/ExpenseTracker/ExpenseTracker'
import PasswordVault from './pages/PasswordVault/PasswordVault'
import CricketScorer from './pages/CricketScorer/CricketScorer'
import TaskReminder from './pages/TaskReminder/TaskReminder'
import Header from './components/Header/Header'
import Scene from './components/Scene/Scene'
import Footer from './components/Footer/Footer'
import RouteEffects from './components/RouteEffects/RouteEffects'
import { ToastContainer } from './components/Toast/Toast'

function AppContent() {
  const { toasts, removeToast } = useAuth();
  
  return (
    <>
      <RouteEffects />
      <a href="#main" className="skip-link">Skip to content</a>
      <Scene />
      <div className="app-root">
        <Header />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-otp" element={<VerifyOtp />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<CookiePolicy />} />
            <Route path="/refunds" element={<RefundPolicy />} />
            <Route path="/safe-usage" element={<SafeUsage />} />
            <Route path="/services/expense-tracker" element={<ExpenseTracker />} />
            <Route path="/services/password-vault" element={<PasswordVault />} />
            <Route path="/services/cricket-scorer" element={<CricketScorer />} />
            <Route path="/services/task-reminder" element={<TaskReminder />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
