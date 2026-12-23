export const API_ENDPOINT = {
  AUTH: {
    LOGIN: "auth/login",
    REGISTER: "auth/register",
    VERIFY_EMAIL: "auth/verify-email",
    RESEND_EMAIL_OTP: "auth/resend-email-otp",
    VERIFICATION_SUCCESSFULL: "auth/verification-success",
    FORGOT_PASSWORD: "auth/forgot-password",
    VERIFY_OTP: "auth/verify-otp",
    RESET_PASSWORD: "auth/reset-password",
    VERIFY_RESET_OTP: "auth/verify-resetOtp",
    RESEND_RESET_OTP: "auth/resend-reset-otp",
    PASSWORD_CHANGED: "auth/password-changed",
    ME: "auth/me",
  },

  VAULT: {
    BASE: "vault",
    CREATE: "vault",
    GET_ALL: "vault",
    GET_BY_ID: (id) => `vault/${id}`,
    UPDATE: (id) => `vault/${id}`,
    TOGGLE_FAVORITE: (id) => `vault/${id}/favorite`,
    DELETE: (id) => `vault/${id}`,
  },
};


