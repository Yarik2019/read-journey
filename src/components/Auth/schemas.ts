import { z } from "zod";

// The same rules the server checks, so most mistakes are caught before sending.
const EMAIL = /^\w+(\.?\w+)*@\w+(\.\w+)+$/;

const email = z
  .string()
  .trim()
  .regex(EMAIL, "Enter a valid email, like test@gmail.com");
const password = z.string().min(7, "At least 7 characters");

export const loginSchema = z.object({ email, password });

export const registrationSchema = z.object({
  name: z.string().trim().min(1, "Enter your name"),
  email,
  password,
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegistrationValues = z.infer<typeof registrationSchema>;
