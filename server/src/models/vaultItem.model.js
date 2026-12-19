import mongoose from "mongoose";

const vaultItemSchema = new mongoose.Schema(
  {
    // Owner of this vault item
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Common fields
    type: {
      type: String,
      required: true,
      enum: ["login", "card", "note", "identity"],
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    subtitle: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },

    favorite: {
      type: Boolean,
      default: false,
    },

    // LOGIN FIELDS
    username: {
      type: String,
      trim: true,
      default: undefined,
    },

    password: {
      type: String,
      default: undefined,
    },

    website: {
      type: String,
      trim: true,
      default: undefined,
    },

    // CARD FIELDS
    cardholder: {
      type: String,
      trim: true,
      default: undefined,
    },

    cardNumber: {
      type: String,
      default: undefined,
    },

    expiryMonth: {
      type: String,
      default: undefined,
    },

    expiryYear: {
      type: String,
      default: undefined,
    },

    cvv: {
      type: String,
      default: undefined,
    },

    // NOTE FIELDS
    content: {
      type: String,
      default: undefined,
    },

    // IDENTITY FIELDS
    fullName: {
      type: String,
      trim: true,
      default: undefined,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: undefined,
    },

    phone: {
      type: String,
      trim: true,
      default: undefined,
    },

    dateOfBirth: {
      type: Date,
      default: undefined,
    },

    address: {
      type: String,
      trim: true,
      default: undefined,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

// Index for retrieving a user's vault items
vaultItemSchema.index({ user: 1, type: 1, createdAt: -1 });

export const VaultItem = mongoose.model("VaultItem", vaultItemSchema);
