import React, { useContext } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Admin from './Pages/Admin';
import Home from './Pages/Home';
import InterviewScheduler from './Pages/InterviewScheduler';
import LoanDetails from './Pages/LoanDetails';
import LoanRequester from './Pages/LoanRequester';
import LoanRequestsManager from './Pages/LoanRequestsManager';
import LoanSimulator from './Pages/LoanSimulator';
import LoanStatus from './Pages/LoanStatus';
import Login from './Pages/Login';
import Recognition from './Pages/Recognition';
import Register from './Pages/Register';
import Navbar from './components/Navbar';
import { UserContext, UserProvider } from './context/UserContext';

function RequireUser({ staff = false, children }) {
  const { user } = useContext(UserContext);
  if (user === undefined) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (staff && !user.is_staff) return <Navigate to="/loan-status" replace />;
  return children;
}

function App() {
  return (
    <UserProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/loan-simulator" element={<LoanSimulator />} />
          <Route path="/loan-requests" element={<RequireUser><LoanRequester /></RequireUser>} />
          <Route path="/loan-status" element={<RequireUser><LoanStatus /></RequireUser>} />
          <Route path="/loan-details/:id" element={<RequireUser><LoanDetails /></RequireUser>} />
          <Route path="/recognition" element={<RequireUser><Recognition /></RequireUser>} />
          <Route path="/staff" element={<RequireUser staff><Admin /></RequireUser>} />
          <Route path="/loan-requests-manager" element={<RequireUser staff><LoanRequestsManager /></RequireUser>} />
          <Route path="/interview-scheduler" element={<RequireUser staff><InterviewScheduler /></RequireUser>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
