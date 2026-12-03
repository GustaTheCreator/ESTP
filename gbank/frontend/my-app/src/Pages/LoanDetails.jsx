import React, { useEffect, useState } from 'react';
import { apiFetch } from '../api';
import { useParams } from 'react-router-dom';
import './Style/LoanStatus.css'; // Reaproveitando o arquivo de estilos do LoanStatus

const LoanDetails = () => {
    const [loanDetails, setLoanDetails] = useState(null);
    const [loadError, setLoadError] = useState(false);
    const { id: loanId } = useParams();

    useEffect(() => {
        const fetchLoanDetails = async () => {
            try {
                const response = await apiFetch(`/api/loan-requests/${loanId}/`);
                if (response.ok) {
                    const data = await response.json();
                    setLoanDetails(data);
                } else {
                    setLoadError(true);
                }
            } catch (error) {
                setLoadError(true);
            }
        };

        fetchLoanDetails();
    }, [loanId]);

    if (!loanDetails) {
        return (
            <div className="loan-status-container">
                <p>{loadError ? 'Não foi possível carregar o pedido.' : 'Carregando detalhes...'}</p>
            </div>
        );
    }

    return (
        <div className="loan-status-container">
            <h2 className="loan-status-title">Detalhes do Empréstimo</h2>
            <div className="loan-status-item">
                <p className="loan-status-id">ID: {loanDetails.id}</p>
                <p className="loan-status-amount">Valor: € {loanDetails.amount}</p>
                <p className="loan-status-status">Status: {loanDetails.status}</p>
                <p className="loan-status-date">Data: {new Date(loanDetails.created_at).toLocaleDateString()}</p>
                <p className="loan-status-other">Duração: {loanDetails.duration_months} meses</p>
            </div>
            <button
                onClick={() => window.history.back()}
                className="loan-status-button styled-button"
            >
                Voltar
            </button>
        </div>
    );
};

export default LoanDetails;
