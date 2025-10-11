import { z } from "zod";

export const schemaUserGoogleAuth = z.object({
  email: z.string(),
  nom: z.string(),
  prenom: z.string(),
  picture: z.string(),
  provider: z.enum(["GOOGLE"]),
  email_verified: z.boolean(),
});

export type UserGoogleAuth = z.infer<typeof schemaUserGoogleAuth>;
