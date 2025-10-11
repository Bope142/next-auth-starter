import { DefaultUser, DefaultJWT } from "next-auth";
import { ENUM_USER_ROLE } from "./enums/users/enum.user-role";

// Interface pour les informations de base de l'utilisateur
export interface NextAuthUserInfo {
  username: string;
  email: string;
  role: ENUM_USER_ROLE;
}

// Interface pour le token d'authentification
export interface NextAuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  refreshExpiresAt: number;
}

// Interface principale pour la session NextAuth (structure comme schemaCookieUserSession)
export interface NextAuthSessionData {
  user: NextAuthUserInfo;
  authTokens: NextAuthTokens;
}

declare module "next-auth" {
  interface Session extends NextAuthSessionData {
    user: NextAuthUserInfo;
    authTokens: NextAuthTokens;
  }

  interface User extends DefaultUser, NextAuthUserInfo {
    authTokens: NextAuthTokens;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT, NextAuthUser {
    token: NextAuthToken;
  }
}

declare module "next-auth/middleware" {
  interface NextAuthRequest extends Request {
    auth: {
      token?: JWT;
      // Autres propriétés si nécessaire
    };
  }
}
