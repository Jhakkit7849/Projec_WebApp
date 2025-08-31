import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Toast from './components/Toast.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import OtpVerify from './pages/OtpVerify.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Lessons from './pages/Lessons.jsx'
import LessonDetail from './pages/LessonDetail.jsx'
import Quiz from './pages/Quiz.jsx'
import Challenges from './pages/Challenges.jsx'
import Community from './pages/Community.jsx'
import Ranking from './pages/Ranking.jsx'
import Profile from './pages/Profile.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import Adminlesson from './pages/AdminCreateLesson.jsx'
import AdminChllenges from './pages/AdminCreateChallenges.jsx'
import CompilerPage from './pages/CompilerPage.jsx'
export default function App(){
  const [toast, setToast] = useState('')
  return (<>
    <Toast message={toast} />
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login setToast={setToast} />} />
      <Route path="/register" element={<Register setToast={setToast} />} />
      <Route path="/verify-otp" element={<OtpVerify setToast={setToast} />} />
      <Route path="/forgot-password" element={<ForgotPassword setToast={setToast} />} />
      <Route path="/reset-password" element={<ResetPassword setToast={setToast} />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Navigate to="/lessons" replace />} />
        <Route path="/lessons" element={<><Navbar /><div className="container"><Lessons /></div></>} />
        <Route path="/lessons/:id" element={<><Navbar /><div className="container"><LessonDetail setToast={setToast} /></div></>} />
        <Route path="/quiz" element={<><Navbar /><div className="container"><Quiz setToast={setToast} /></div></>} />
        <Route path="/challenges" element={<><Navbar /><div className="container"><Challenges setToast={setToast} /></div></>} />
        <Route path="/community" element={<><Navbar /><div className="container"><Community setToast={setToast} /></div></>} />
        <Route path="/ranking" element={<><Navbar /><div className="container"><Ranking /></div></>} />
        <Route path="/profile" element={<><Navbar /><div className="container"><Profile setToast={setToast} /></div></>} />
        <Route path="/admin/dashboard" element={<><Navbar /><div className="container"><AdminDashboard setToast={setToast} /></div></>} />
        <Route path="/admin/lessons" element={<Adminlesson setToast={setToast} />} />
        <Route path="/admin/challenges" element={<AdminChllenges setToast={setToast} />} />
        <Route path="/compiler" element={<CompilerPage setToast={setToast} />} />
      </Route>
      <Route path="*" element={<div className="container">Not Found</div>} />
    </Routes>
  </>)
}