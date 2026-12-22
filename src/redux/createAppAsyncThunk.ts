import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RequestError } from "../api/client";

/** createAsyncThunk whose errors are always a RequestError ({ message, status }). */
export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  rejectValue: RequestError;
}>();
