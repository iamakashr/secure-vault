import { z } from "zod";

// Common fields
const titleRules = z
  .string()
  .trim()
  .min(1, "Title is required")
  .max(100, "Title cannot exceed 100 characters");

const subtitleRules = z
  .string()
  .trim()
  .max(150, "Subtitle cannot exceed 150 characters")
  .optional();

const favoriteRules = z.boolean().optional();

// LOGIN VALIDATION
const loginSchema = z.object({
  type: z.literal("login"),
  title: titleRules,
  subtitle: subtitleRules,
  favorite: favoriteRules,

  username: z.string().trim().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
  website: z.string().trim().optional(),
});

// CARD VALIDATION
const cardSchema = z.object({
  type: z.literal("card"),
  title: titleRules,
  subtitle: subtitleRules,
  favorite: favoriteRules,

  cardholder: z.string().trim().min(1, "Cardholder name is required"),
  cardNumber: z
    .string()
    .regex(/^\d{12,19}$/, "Please enter a valid card number"),
  expiryMonth: z
    .string()
    .regex(/^(0[1-9]|1[0-2])$/, "Please enter a valid expiry month"),
  expiryYear: z.string().regex(/^\d{4}$/, "Please enter a valid expiry year"),
  cvv: z.string().regex(/^\d{3,4}$/, "Please enter a valid CVV"),
});

// NOTE VALIDATION
const noteSchema = z.object({
  type: z.literal("note"),
  title: titleRules,
  subtitle: subtitleRules,
  favorite: favoriteRules,

  content: z.string().min(1, "Note content is required"),
});

// IDENTITY VALIDATION
const identitySchema = z.object({
  type: z.literal("identity"),
  title: titleRules,
  subtitle: subtitleRules,
  favorite: favoriteRules,

  fullName: z.string().trim().min(1, "Full name is required"),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional(),
  phone: z.string().trim().optional(),
  dateOfBirth: z.coerce.date().optional(),
  address: z.string().trim().optional(),
});

// CREATE VAULT ITEM
export const createVaultItemSchema = z.discriminatedUnion("type", [
  loginSchema,
  cardSchema,
  noteSchema,
  identitySchema,
]);

// UPDATE VAULT ITEM
export const updateVaultItemSchema = z
  .object({
    title: titleRules.optional(),
    subtitle: subtitleRules,
    favorite: favoriteRules,

    username: z.string().trim().optional(),
    password: z.string().min(1).optional(),
    website: z.string().trim().optional(),

    cardholder: z.string().trim().optional(),
    cardNumber: z
      .string()
      .regex(/^\d{12,19}$/)
      .optional(),
    expiryMonth: z
      .string()
      .regex(/^(0[1-9]|1[0-2])$/)
      .optional(),
    expiryYear: z
      .string()
      .regex(/^\d{4}$/)
      .optional(),
    cvv: z
      .string()
      .regex(/^\d{3,4}$/)
      .optional(),

    content: z.string().optional(),

    fullName: z.string().trim().optional(),
    email: z.string().trim().email().optional(),
    phone: z.string().trim().optional(),
    dateOfBirth: z.coerce.date().optional(),
    address: z.string().trim().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update",
  });

// TOGGLE FAVORITE
export const toggleFavoriteSchema = z.object({
  favorite: z.boolean({
    required_error: "Favorite status is required",
  }),
});
