import { z } from "zod";
import { schemaMenuUser } from "./validator.user-session";
import { schemaUserCurrency } from "./validator.user-session";

export const schemaProfilUser = z.object({
  defaultCurrency: schemaUserCurrency.nullable(),
  currencies: z.array(schemaUserCurrency),
  menuUser: z.array(schemaMenuUser).nullable(),
});

export type ProfilUser = z.infer<typeof schemaProfilUser>;
