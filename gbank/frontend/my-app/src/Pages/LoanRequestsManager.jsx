import React, { useEffect, useState } from 'react';
import { apiFetch } from '../api';
import { useNavigate } from 'react-router-dom';

const LoanRequestsManager = () => {
    const [loanRequests, setLoanRequests] = useState([]);
    const navigate = useNavigate();
    const [page, setPage] = useState(1);
    const [hasNext, setHasNext] = useState(false);

    useEffect(() => {
        const fetchLoanRequests = async () => {
            try {
                const response = await apiFetch(`/api/loan-requests/?page=${page}`);
                if (response.ok) {
                    const data = await response.json();
                    setLoanRequests(data.results);
                    setHasNext(Boolean(data.next));
                } else {
                    alert('Erro ao buscar solicitações.');
                }
            } catch (error) {
                alert('Erro ao buscar solicitações.');
            }
        };

        fetchLoanRequests();
    }, [page]);

    const handleViewDetails = (id) => {
        navigate(`/loan-details/${id}`);
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            const response = await apiFetch(`/api/loan-requests/${id}/update-status/`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status }),
            });

            if (response.ok) {
                const updated = await response.json();
                setLoanRequests((prev) => prev.map((loan) => loan.id === id ? updated : loan));
            } else {
                alert('Erro ao atualizar o status.');
            }
        } catch (error) {
            alert('Erro ao atualizar o status.');
        }
    };

    return (
        <div>
            <h2>Gerenciamento de Solicitações</h2>
            {loanRequests.map((loan) => (
                <div key={loan.id}>
                    <p>ID: {loan.id}</p>
                    <p>Valor: {loan.amount}</p>
                    <p>Status: {loan.status}</p>
                    <button onClick={() => handleViewDetails(loan.id)}>Ver Detalhes</button>
                    <button onClick={() => handleStatusUpdate(loan.id, 'approved')}>Aprovar</button>
                    <button onClick={() => handleStatusUpdate(loan.id, 'rejected')}>Rejeitar</button>
                </div>
            ))}
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>Anterior</button>
            <button disabled={!hasNext} onClick={() => setPage(page + 1)}>Próxima</button>
        </div>
    );
};

export default LoanRequestsManager;
