import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the GBank homepage with links for visitors', async () => {
  const request = jest.fn().mockResolvedValue({ ok: false });
  global.fetch = request;
  window.history.pushState({}, '', '/');
  render(<App />);
  expect(screen.getByText('GBank')).toBeInTheDocument();
  expect(await screen.findByRole('link', { name: 'Login' })).toBeInTheDocument();
  expect(request).toHaveBeenCalledWith('/api/session/', expect.anything());
});
