import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import axios from 'axios';
import App from './App';

vi.mock('axios');

const id = '507f1f77bcf86cd799439011';

it('renders and toggles a stored todo in both directions', async () => {
  axios.get.mockResolvedValue({ data: { data: [{ _id: id, text: 'Test todo' }] } });
  axios.patch.mockResolvedValueOnce({ data: { data: { _id: id, text: 'Test todo', completed: true } } })
    .mockResolvedValueOnce({ data: { data: { _id: id, text: 'Test todo', completed: false } } });
  render(<App />);
  expect(screen.getByText('Todos')).toBeTruthy();
  const checkbox = await screen.findByRole('checkbox', { name: 'Test todo' });
  expect(checkbox.checked).toBe(false);
  fireEvent.click(checkbox);
  await waitFor(() => expect(checkbox.checked).toBe(true));
  expect(axios.patch).toHaveBeenCalledWith('/api/todos/' + id, { completed: true });
  fireEvent.click(checkbox);
  await waitFor(() => expect(checkbox.checked).toBe(false));
  expect(axios.patch).toHaveBeenCalledWith('/api/todos/' + id, { completed: false });
});
