import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/LoginPage'
import { ApplicationPage } from './pages/ApplicationPage'
import { AdminPage } from './pages/AdminPage'
export default function App() {
 return <Routes><Route path="/login" element={<LoginPage/>}/><Route path="/application" element={<ApplicationPage/>}/><Route path="/admin/login" element={<AdminPage/>}/><Route path="/admin" element={<AdminPage/>}/><Route path="*" element={<Navigate to="/login" replace/>}/></Routes>
}