import { z } from "zod";

/**
 * Register Validation
 */
export const registerSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),

  email: z.string().email("Invalid email format"),

  phone: z.string().regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),

  password: z.string().min(6, "Password must be at least 6 characters"),

  accountType: z.enum(["Savings", "Current"], {
    errorMap: () => ({
      message: "Account type must be Savings or Current",
    }),
  }),
});

/**
 * Login Validation
 */
export const loginSchema = z.object({
  email: z.string().email("Invalid email format"),

  password: z.string().min(1, "Password is required"),
});
