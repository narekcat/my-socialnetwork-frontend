import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { store } from '../../app/store.js';
import { AuthPage } from './AuthPage.jsx';

describe('AuthPage', () => {
  it('presents the complete account creation form', () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <AuthPage mode="register" />
        </MemoryRouter>
      </Provider>,
    );

    expect(screen.getByRole('heading', { name: 'Join My Social Network' })).toBeInTheDocument();
    expect(screen.getByLabelText('Display name')).toBeRequired();
    expect(screen.getByLabelText('Username')).toBeRequired();
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
    expect(screen.getByRole('button', { name: 'Create my account' })).toBeEnabled();
  });
});
