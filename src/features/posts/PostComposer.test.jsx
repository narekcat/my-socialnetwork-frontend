import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { describe, expect, it } from 'vitest';
import { store } from '../../app/store.js';
import { PostComposer } from './PostComposer.jsx';

describe('PostComposer', () => {
  it('progressively reveals the original title and body post form', async () => {
    const user = userEvent.setup();
    render(
      <Provider store={store}>
        <PostComposer user={{ username: 'narek', displayName: 'Narek Vardzelyan' }} />
      </Provider>,
    );

    await user.click(screen.getByRole('button', { name: /Share an idea/i }));

    expect(screen.getByLabelText('Post title')).toBeRequired();
    expect(screen.getByLabelText('Post body')).toBeRequired();
    expect(screen.getByRole('button', { name: 'Publish' })).toBeEnabled();
  });
});
