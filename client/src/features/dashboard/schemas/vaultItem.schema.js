import { z } from "zod";

export const vaultItemSchema = z.discriminatedUnion("type", [
  // Login
  z.object({
    type: z.literal("login"),
    loginName: z.string().trim().min(1, "Name is required"),
    website: z.string().optional(),
    username: z.string().trim().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
  }),

  // Card
  z.object({
    type: z.literal("card"),
    cardName: z.string().trim().min(1, "Card name is required"),
    cardholder: z.string().trim().min(1, "Cardholder name is required"),
    cardNumber: z.string().regex(/^\d{12,19}$/, "Enter a valid card number"),
    expiryDate: z
      .string()
      .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format"),
    cvv: z.string().regex(/^\d{3,4}$/, "Enter a valid CVV"),
  }),

  // Secure Note
  z.object({
    type: z.literal("note"),
    noteTitle: z.string().trim().min(1, "Title is required"),
    noteContent: z.string().trim().min(1, "Note cannot be empty"),
  }),

  // Identity
  z.object({
    type: z.literal("identity"),
    identityName: z.string().trim().min(1, "Identity name is required"),
    fullName: z.string().trim().min(1, "Full name is required"),
    identityEmail: z.string().optional(),
    phone: z.string().optional(),
    dateOfBirth: z.string().optional(),
    address: z.string().optional(),
  }),
]);
