import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoanSimulator from './LoanSimulator';

test('estimates the instalment at zero and nonzero interest', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <LoanSimulator />
    </MemoryRouter>
  );
  fireEvent.change(screen.getByLabelText('Valor do empréstimo (€)'), { target: { value: '1200' } });
  fireEvent.change(screen.getByLabelText('Duração (meses)'), { target: { value: '12' } });
  fireEvent.change(screen.getByLabelText('Taxa nominal anual (%)'), { target: { value: '0' } });
  fireEvent.click(screen.getByRole('button', { name: 'Simular' }));
  expect(screen.getByRole('status')).toHaveTextContent('100,00');
  fireEvent.change(screen.getByLabelText('Taxa nominal anual (%)'), { target: { value: '12' } });
  fireEvent.click(screen.getByRole('button', { name: 'Simular' }));
  expect(screen.getByRole('status')).toHaveTextContent('106,62');
});
