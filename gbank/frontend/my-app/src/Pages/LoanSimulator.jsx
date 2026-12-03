import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Style/LoanSimulator.css';

const currency = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' });

export default function LoanSimulator() {
    const [monthlyPayment, setMonthlyPayment] = useState(null);

    function simulate(event) {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const amount = Number(fields.get('amount'));
        const months = Number(fields.get('months'));
        const monthlyRate = Number(fields.get('rate')) / 1200;
        const payment = monthlyRate === 0
            ? amount / months
            : amount * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
        setMonthlyPayment(payment);
    }

    return (
        <div className="loan-simulator-container">
            <h2 className="loan-simulator-title">Simulador de Empréstimo</h2>
            <form className="loan-simulator-form" onSubmit={simulate}>
                <label htmlFor="simulation-amount">Valor do empréstimo (€)</label>
                <input id="simulation-amount" name="amount" type="number" min="0.01" step="0.01" required className="loan-simulator-input" />
                <label htmlFor="simulation-months">Duração (meses)</label>
                <input id="simulation-months" name="months" type="number" min="1" step="1" required className="loan-simulator-input" />
                <label htmlFor="simulation-rate">Taxa nominal anual (%)</label>
                <input id="simulation-rate" name="rate" type="number" min="0" step="0.01" required className="loan-simulator-input" />
                <button type="submit" className="loan-simulator-button">Simular</button>
                {monthlyPayment !== null && <p role="status">Prestação estimada: {currency.format(monthlyPayment)}</p>}
                <Link to="/loan-requests">Solicitar empréstimo</Link>
            </form>
        </div>
    );
}
