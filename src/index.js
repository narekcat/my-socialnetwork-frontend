import React from 'react';
import { render } from 'react-dom';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import postApp from './reducers';
import App from './components/App';
import { loadState, saveState } from './utils/localStorage';

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

const preloadedState = loadState();
const store = createStore(
    postApp,
    preloadedState,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

store.subscribe(() => {
    saveState(store.getState());
});

render(
    <Provider store={store}>
        <App />
    </Provider>,
    document.getElementById('root')
)
