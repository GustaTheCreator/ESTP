import React, { useEffect, useState } from 'react';
import { apiFetch } from '../api';
import './Style/LoanStatus.css'; // Arquivo de estilos

const LoanStatus = () => {
    const [loans, setLoans] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasNext, setHasNext] = useState(false);

    useEffect(() => {
        const fetchLoans = async () => {
            try {
                const response = await apiFetch(`/api/loan-requests/?page=${currentPage}`);
                if (response.ok) {
                    const data = await response.json();
                    setLoans(data.results);
                    setHasNext(Boolean(data.next));
                } else {
                    alert('Erro ao buscar solicitações.');
                }
            } catch (error) {
                alert('Erro ao buscar solicitações.');
            }
        };

        fetchLoans();
    }, [currentPage]);

    const handlePageChange = (page) => {
        if (page > 0) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="loan-status-container">
            <h2 className="loan-status-title">Status das Solicitações</h2>
            {loans.map((loan) => (
                <div key={loan.id} className="loan-status-item">
                    <p className="loan-status-id">ID: {loan.id}</p>
                    <p className="loan-status-amount">Valor: € {loan.amount}</p>
                    <p className="loan-status-status">Status: {loan.status}</p>
                    <p className="loan-status-date">Data: {new Date(loan.created_at).toLocaleDateString()}</p>
                    <button
                        onClick={() => window.location.href = `/loan-details/${loan.id}`}
                    className="loan-status-button styled-button">Detalhes</button>
                </div>
            ))}
            <div className="loan-status-pagination">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="loan-status-button styled-button"
                >
                    ⬅ Anterior
                </button>
                <span className="loan-status-page-info">
                    Página {currentPage}
                </span>
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={!hasNext}
                    className="loan-status-button styled-button"
                >
                    Próximo ➡
                </button>
            </div>
        </div>
    );
};

export default LoanStatus;
