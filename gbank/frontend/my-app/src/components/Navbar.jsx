import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
import { UserContext } from '../context/UserContext';
import './Style/Navbar.css';

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      const response = await apiFetch('/api/logout/', { method: 'POST' });
      if (!response.ok) throw new Error('Logout failed');
      setUser(null);
      navigate('/login');
    } catch (error) {
      alert('Erro ao terminar sessão.');
    }
  }

  return (
    <nav className="navbar">
      <ul>
        <Link to="/" className="nav-link">GBank</Link>
        <Link to="/loan-simulator" className="nav-link">Simular Empréstimo</Link>
        {user ? (
          <>
            <Link to="/loan-requests" className="nav-link">Solicitar Empréstimo</Link>
            <Link to="/loan-status" className="nav-link">Estado dos Pedidos</Link>
            {user.is_staff && <Link to="/staff" className="nav-link">Administração</Link>}
            <button type="button" onClick={handleLogout} className="nav-link logout-button">Sair</button>
          </>
        ) : user === null && (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Registar</Link>
          </>
        )}
      </ul>
    </nav>
  );
}
