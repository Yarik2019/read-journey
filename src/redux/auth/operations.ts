import * as authApi from "../../api/auth";
import { toRequestError } from "../../api/client";
import { createAppAsyncThunk } from "../createAppAsyncThunk";

export const register = createAppAsyncThunk(
  "auth/register",
  async (
    values: { name: string; email: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      return await authApi.signUp(values);
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  },
);

export const logIn = createAppAsyncThunk(
  "auth/logIn",
  async (values: { email: string; password: string }, { rejectWithValue }) => {
    try {
      return await authApi.signIn(values);
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  },
);

export const logOut = createAppAsyncThunk(
  "auth/logOut",
  async (_, { rejectWithValue }) => {
    try {
      await authApi.signOut();
    } catch (error) {
      // The slice signs out locally either way.
      return rejectWithValue(toRequestError(error));
    }
  },
);

/** On start: checks the saved token and loads the user; null when there is no token. */
export const refreshUser = createAppAsyncThunk(
  "auth/refreshUser",
  async (_, { getState, rejectWithValue }) => {
    const { auth } = getState() as { auth: { token: string | null } };
    if (!auth.token) return null;
    try {
      const { name, email } = await authApi.getCurrentUser();
      return { name, email };
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  },
);
