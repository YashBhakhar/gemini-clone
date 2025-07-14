import z from "zod";

export const loginSchema = z.object({
    countryCode: z.string().min(1, "Please select a country"),
    phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
})

export type LoginForm = z.infer<typeof loginSchema>

export const verifySchema = z.object({
    otp: z.string().length(6, "OTP must be 6 digits"),
})

export type VerifyForm = z.infer<typeof verifySchema>