import { configureStore } from '@reduxjs/toolkit';
import { socialApi } from '../services/socialApi.js';

export const store = configureStore({
  reducer: {
    [socialApi.reducerPath]: socialApi.reducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(socialApi.middleware),
});
