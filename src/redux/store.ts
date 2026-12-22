import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";
import type { Storage } from "redux-persist";
import { configureClient } from "../api/client";
import authReducer, { sessionEnded, tokensRefreshed } from "./auth/slice";
import booksReducer from "./books/slice";

// redux-persist/lib/storage is CommonJS and breaks under Vite, so use localStorage directly.
const storage: Storage = {
  getItem: async (key: string) => localStorage.getItem(key),
  setItem: async (key: string, value: string) =>
    localStorage.setItem(key, value),
  removeItem: async (key: string) => localStorage.removeItem(key),
};

// Only the tokens are kept between visits; the user is loaded again on start.
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["token", "refreshToken"],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  books: booksReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

configureClient({
  getTokens: () => {
    const { token, refreshToken } = store.getState().auth;
    return token && refreshToken ? { token, refreshToken } : null;
  },
  onTokens: (tokens) => store.dispatch(tokensRefreshed(tokens)),
  onSessionEnd: () => store.dispatch(sessionEnded()),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
