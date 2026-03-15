import { configureStore } from '@reduxjs/toolkit';
import testReducer from './test/testSlice';
import { authApi } from './auth/authApi';

export const store = configureStore({
  reducer: {
    // local
    test: testReducer,

    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMidleware) => getDefaultMidleware().concat(authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
