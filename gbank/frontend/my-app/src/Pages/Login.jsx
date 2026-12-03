import React, { useContext, useState } from 'react';
import { apiFetch } from '../api';
import './Style/Login.css'; // Arquivo de estilos
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Login = () => {
    const navigate = useNavigate();
    const { setUser } = useContext(UserContext);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            const response = await apiFetch('/api/login/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });
            if (response.ok) {
                const user = await response.json();
                setUser(user);
                navigate(user.is_staff ? '/staff' : '/loan-status');
            } else {
                alert('Erro ao fazer login.');
            }
        } catch (error) {
            alert('Erro ao fazer login.');
        }
    };

    return (
        <div className="auth-container">
            <h2 className="auth-title">Login</h2>
            <div className="auth-form">
                <input
                    type="text"
                    placeholder="Usuário"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="auth-input"
                />
                <input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="auth-input"
                />
                <button onClick={handleLogin} className="auth-button">Entrar</button>
            </div>
        </div>
    );
};

export default Login;
