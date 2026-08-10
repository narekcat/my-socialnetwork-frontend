import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { socialApi } from '../services/socialApi.js';
import { App } from './App.jsx';

const currentUser = {
  id: 'user-1',
  username: 'codexqa',
  displayName: 'Codex QA',
  bio: '',
  avatarUrl: '',
};

function createTestStore() {
  return configureStore({
    reducer: { [socialApi.reducerPath]: socialApi.reducer },
    middleware: getDefaultMiddleware => getDefaultMiddleware().concat(socialApi.middleware),
  });
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App session lifecycle', () => {
  it('removes the cached user on logout without refetching the protected feed', async () => {
    const requests = [];
    const BrowserRequest = globalThis.Request;
    class TestRequest extends BrowserRequest {
      constructor(input, init) {
        super(typeof input === 'string' ? new URL(input, window.location.origin) : input, init);
      }
    }
    vi.stubGlobal('Request', TestRequest);
    const fetchMock = vi.fn(async input => {
      const request = typeof input === 'string' ? { url: input, method: 'GET' } : input;
      const url = new URL(request.url, window.location.origin);
      requests.push({ method: request.method, path: url.pathname, scope: url.searchParams.get('scope') });

      if (request.method === 'GET' && url.pathname.endsWith('/auth/me')) {
        return jsonResponse({ data: { user: currentUser } });
      }
      if (request.method === 'GET' && url.pathname.endsWith('/posts')) {
        return jsonResponse({ data: { posts: [], nextCursor: null } });
      }
      if (request.method === 'POST' && url.pathname.endsWith('/auth/logout')) {
        return new Response(null, { status: 204 });
      }
      throw new Error(`Unexpected request: ${request.method} ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    render(
      <Provider store={createTestStore()}>
        <MemoryRouter initialEntries={['/feed']}>
          <App />
        </MemoryRouter>
      </Provider>,
    );

    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'Codex QA' }));
    await user.click(screen.getByRole('button', { name: 'Log out' }));

    expect(await screen.findAllByRole('link', { name: 'Log in' })).not.toHaveLength(0);
    expect(screen.queryByRole('button', { name: 'Codex QA' })).not.toBeInTheDocument();
    expect(requests.filter(request => request.scope === 'feed')).toHaveLength(1);
  });
});
