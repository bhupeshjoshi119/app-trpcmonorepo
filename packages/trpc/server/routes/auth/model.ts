import { z } from "../../schema";

export const signUpInputSchema = z.object({
  fullName: z.string().min(2).max(80).describe("Full name of the user"),
  email: z.string().email().describe("Email address of the user"),
  password: z.string().min(6).describe("Password for the account"),
});

export const signInInputSchema = z.object({
  email: z.string().email().describe("Email address of the user"),
  password: z.string().describe("Password for the account"),
});

export const authOutputSchema = z.object({
  id: z.string().describe("User ID"),
});

export type SignUpInput = z.infer<typeof signUpInputSchema>;
export type SignInInput = z.infer<typeof signInInputSchema>;
