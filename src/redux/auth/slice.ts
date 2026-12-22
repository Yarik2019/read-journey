import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../api/auth";
import type { Tokens } from "../../api/client";
import { logIn, logOut, refreshUser, register } from "./operations";

type AuthState = {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  /** True until the saved session has been checked on start. */
  isRefreshing: boolean;
};

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  isRefreshing: true,
};

const signedOut = (state: AuthState) => {
  state.user = null;
  state.token = null;
  state.refreshToken = null;
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    tokensRefreshed(state, { payload }: PayloadAction<Tokens>) {
      state.token = payload.token;
      state.refreshToken = payload.refreshToken;
    },
    sessionEnded: signedOut,
  },
  extraReducers: (builder) => {
    builder
      .addCase(refreshUser.pending, (state) => {
        state.isRefreshing = true;
      })
      .addCase(refreshUser.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.isRefreshing = false;
      })
      .addCase(refreshUser.rejected, (state, { payload }) => {
        // A network error keeps the tokens to try again later; a bad token signs out.
        if (payload?.status === 401) signedOut(state);
        state.isRefreshing = false;
      })
      .addCase(logOut.fulfilled, signedOut)
      .addCase(logOut.rejected, signedOut);

    for (const thunk of [register, logIn]) {
      builder.addCase(thunk.fulfilled, (state, { payload }) => {
        state.user = { name: payload.name, email: payload.email };
        state.token = payload.token;
        state.refreshToken = payload.refreshToken;
      });
    }
  },
});

export const { tokensRefreshed, sessionEnded } = authSlice.actions;
export default authSlice.reducer;
