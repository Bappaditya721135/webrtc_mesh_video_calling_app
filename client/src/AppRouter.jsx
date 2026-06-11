import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import SignIn from './components/auth/SignIn.jsx'
import SignUp from './components/auth/SignUp.jsx'
import MainLayout from './components/layouts/MainLayout.jsx'
import Home from './components/home/Home.jsx'
import Dashboard from './components/dashboard/Dashboard.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import PublicRoute from './routes/PublicRoute.jsx'
import Call from './pages/Call.jsx'


function AppRouter() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route element={<PublicRoute />}>
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp/>} />
        </Route>
        <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/call/:id" element={<Call />} />
        </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
