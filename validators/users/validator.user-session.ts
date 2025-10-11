import { ENUM_USER_ROLE } from "@/types/enums/users/enum.user-role";
import { z } from "zod";

export const schemaUserInfoSession = z.object({
  username: z.string().min(1),
  email: z.email("Email invalide"),
  role: ENUM_USER_ROLE,
});

export type UserInfoSession = z.infer<typeof schemaUserInfoSession>;

export const schemaUserAccessToken = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  expiresAt: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,
      "Format attendu: YYYY-MM-DD HH:MM:SS"
    ),
  refreshExpiresAt: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,
      "Format attendu: YYYY-MM-DD HH:MM:SS"
    ),
});

export type UserAccessToken = z.infer<typeof schemaUserAccessToken>;

export const schemaUserSession = z.object({
  user: schemaUserInfoSession,
  authTokens: schemaUserAccessToken,
});

export type UserSession = z.infer<typeof schemaUserSession>;
