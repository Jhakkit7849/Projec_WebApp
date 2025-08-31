import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
const isAuthed = ()=> !!localStorage.getItem('token')
export default function ProtectedRoute(){ return isAuthed() ? <Outlet/> : <Navigate to="/login" replace/> }