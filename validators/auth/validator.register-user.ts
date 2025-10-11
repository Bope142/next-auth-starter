import { z } from "zod";

export const schemaRegisterUser = z.object({
  username: z
    .string()
    .min(1, { message: "Le nom d'utilisateur est obligatoire" }),
  email: z.email({ message: "Adresse e-mail invalide" }),
  password: z.string().min(1, { message: "Le mot de passe est obligatoire" }),
});

export type RegisterUser = z.infer<typeof schemaRegisterUser>;
