import { z } from "zod";

export const ENUM_USER_ROLE = z.enum([
  "ADMIN",
  "MANAGER",
  "EMPLOYEE",
  "ACCOUNTANT",
  "CUSTOMER",
  "CASHIER",
  "ROOT",
  "RECEPTIONIST",
  "TECHNICIAN",
]);

export type ENUM_USER_ROLE = z.infer<typeof ENUM_USER_ROLE>;

export const helpEnumUserRole = (role: ENUM_USER_ROLE) => {
  switch (role) {
    case "ADMIN":
      return "Administrateur";
    case "MANAGER":
      return "Gestionnaire";
    case "EMPLOYEE":
      return "Employé";
    case "ACCOUNTANT":
      return "Comptable";
    case "CUSTOMER":
      return "Client";
    case "CASHIER":
      return "Caissier";
    case "ROOT":
      return "Root";
    case "RECEPTIONIST":
      return "Réceptionniste";
    case "TECHNICIAN":
      return "Technicien";
    default:
      return "Utilisateur";
  }
};
