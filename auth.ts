import NextAuth, {
  AuthError,
  CredentialsSignin,
  NextAuthConfig,
  Profile,
  Session,
  User,
} from "next-auth";

import axios from "axios";
import { JWT } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import { validateApiResponse } from "./libs/validateApiResponse";
import { convertExpiresInToSeconds } from "./utils/utils.times";
import { ENV } from "./env";
import { encryptToken } from "./libs/cryptoToken";
import {
  schemaUserSession,
  UserSession,
} from "./validators/users/validator.user-session";
import { UserGoogleAuth } from "./validators/auth/validator.user.google-auth";
import { mockManagerSession } from "./mocks/session-user";

// Constants
const LOGIN_URL = `${ENV.API_BASE_URL}auth/signin`;
const SESSION_EXPIRATION = convertExpiresInToSeconds(
  ENV.EXPIRATION_TIME_SESSION
);

// Helper to extract error message from axios error
function extractAuthError(error: unknown): AuthError {
  const axiosError = error as {
    response?: {
      data?: { message?: string; code?: string };
    };
  };
  const customError = new AuthError(
    axiosError.response?.data?.message || "Failed to login"
  );
  customError.name = axiosError.response?.data?.code || "CustomAuthError";
  return customError;
}

const config = {
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const email = credentials.email as string | undefined;
        const password = credentials.password as string | undefined;

        if (!email || !password) {
          throw new CredentialsSignin("Please provide both email & password");
        }
        const body = {
          email,
          password,
        };

        try {
          // Here put the logic to sign in with email and password from the database or from the api with the credentials
          // const responseSignin = await axios.post(LOGIN_URL, body);

          // if (responseSignin.status !== 201) {
          //   throw new AuthError("Please provide both email & password");
          // }

          // if (
          //   responseSignin &&
          //   typeof responseSignin === "object" &&
          //   "data" in responseSignin &&
          //   responseSignin.data &&
          //   responseSignin.data.success === true &&
          //   responseSignin.data.data
          // ) {
          //   const responseLogin: UserSession = validateApiResponse(
          //     responseSignin.data.data,
          //     schemaUserSession
          //   );

          //   const encryptedToken = await encryptToken(
          //     responseLogin.authTokens.accessToken
          //   );
          //   const encryptedRefreshToken = await encryptToken(
          //     responseLogin.authTokens.refreshToken
          //   );

          //   const response = responseSignin.data.data;
          //   const session: UserSession = validateApiResponse(
          //     response,
          //     schemaUserSession
          //   );

          //   // Set token expiration 30 minutes before actual expiry
          //   const expireDateAccessToken = new Date(
          //     session.authTokens.expiresAt
          //   );
          //   expireDateAccessToken.setMinutes(
          //     expireDateAccessToken.getMinutes() - 30
          //   );

          //   const expireDateRefreshToken = new Date(
          //     session.authTokens.refreshExpiresAt
          //   );
          //   expireDateRefreshToken.setMinutes(
          //     expireDateRefreshToken.getMinutes() - 30
          //   );

          //   return {
          //     username: session.user.username,
          //     email: session.user.email,
          //     role: session.user.role,
          //     authTokens: {
          //       accessToken: encryptedToken,
          //       refreshToken: encryptedRefreshToken,
          //       expiresAt: expireDateAccessToken.getTime(),
          //       refreshExpiresAt: expireDateRefreshToken.getTime(),
          //     },
          //     user: session.user,
          //   };
          // } else {
          //   throw new AuthError("Please provide both email & password");
          // }

          // For now, we will return a mock session

          const responseLogin: UserSession = validateApiResponse(
            mockManagerSession,
            schemaUserSession
          );

          const encryptedToken = await encryptToken(
            responseLogin.authTokens.accessToken
          );
          const encryptedRefreshToken = await encryptToken(
            responseLogin.authTokens.refreshToken
          );

          const response = mockManagerSession;
          const session: UserSession = validateApiResponse(
            response,
            schemaUserSession
          );

          // Set token expiration 30 minutes before actual expiry
          const expireDateAccessToken = new Date(session.authTokens.expiresAt);
          expireDateAccessToken.setMinutes(
            expireDateAccessToken.getMinutes() - 30
          );

          const expireDateRefreshToken = new Date(
            session.authTokens.refreshExpiresAt
          );
          expireDateRefreshToken.setMinutes(
            expireDateRefreshToken.getMinutes() - 30
          );

          return {
            username: session.user.username,
            email: session.user.email,
            role: session.user.role,
            authTokens: {
              accessToken: encryptedToken,
              refreshToken: encryptedRefreshToken,
              expiresAt: expireDateAccessToken.getTime(),
              refreshExpiresAt: expireDateRefreshToken.getTime(),
            },
            user: session.user,
          };
        } catch (error: unknown) {
          console.log("error", error);
          throw extractAuthError(error);
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: SESSION_EXPIRATION,
  },
  callbacks: {
    // Always authorize
    authorized() {
      return true;
    },
    // Always allow sign in
    async signIn({ account, profile, user }) {
      // Google sign in
      //---------------------------------------------------------------------------------------------------------------
      if (account && account.provider === "google" && profile) {
        return true;
      }
      //---------------------------------------------------------------------------------------------------------------
      // Google sign in
      //---------------------------------------------------------------------------------------------------------------
      if (account && account.provider === "credentials" && profile) {
        return true;
      }
      //---------------------------------------------------------------------------------------------------------------
      // Google sign in
      //---------------------------------------------------------------------------------------------------------------
      if (account && account.provider === "google" && profile) {
        const {
          email,
          family_name: nom = "Unknown Last Name",
          given_name: prenom = "Unknown First Name",
          picture: picture = "",
          email_verified: email_verified = false,
        } = profile as Profile & {
          family_name?: string;
          given_name?: string;
          picture?: string;
          email_verified?: boolean;
        };

        if (!email) {
          console.error("Email is missing in the profile, cannot proceed.");
          return false;
        }

        // For now, we will return a mock session
        const responseLogin: UserSession = validateApiResponse(
          mockManagerSession,
          schemaUserSession
        );

        const encryptedToken = await encryptToken(
          responseLogin.authTokens.accessToken
        );
        const encryptedRefreshToken = await encryptToken(
          responseLogin.authTokens.refreshToken
        );

        const response = mockManagerSession;
        const session: UserSession = validateApiResponse(
          response,
          schemaUserSession
        );

        // Set token expiration 30 minutes before actual expiry
        const expireDateAccessToken = new Date(session.authTokens.expiresAt);
        expireDateAccessToken.setMinutes(
          expireDateAccessToken.getMinutes() - 30
        );

        const expireDateRefreshToken = new Date(
          session.authTokens.refreshExpiresAt
        );
        expireDateRefreshToken.setMinutes(
          expireDateRefreshToken.getMinutes() - 30
        );

        user.email = session.user.email;
        user.username = session.user.username;
        user.role = session.user.role;
        user.authTokens = {
          accessToken: encryptedToken,
          refreshToken: encryptedRefreshToken,
          expiresAt: expireDateAccessToken.getTime(),
          refreshExpiresAt: expireDateRefreshToken.getTime(),
        };

        return true;

        // Here is where you should implement the logic to authenticate with Google,
        // or send the data to an API for authentication.

        // const body: UserGoogleAuth = {
        //   email,
        //   nom,
        //   prenom,
        //   picture,
        //   provider: "GOOGLE",
        //   email_verified,
        // };

        // try {
        //   const responseSignin = await axios.post(LOGIN_URL, body);

        //   if (responseSignin.status !== 201) {
        //     throw new AuthError("Please provide both email & password");
        //   }

        //   if (
        //     responseSignin &&
        //     typeof responseSignin === "object" &&
        //     "data" in responseSignin &&
        //     responseSignin.data &&
        //     responseSignin.data.success === true &&
        //     responseSignin.data.data
        //   ) {
        //     const responseLogin: UserSession = validateApiResponse(
        //       responseSignin.data.data,
        //       schemaUserSession
        //     );

        //     const encryptedToken = await encryptToken(
        //       responseLogin.authTokens.accessToken
        //     );
        //     const encryptedRefreshToken = await encryptToken(
        //       responseLogin.authTokens.refreshToken
        //     );

        //     const response = responseSignin.data.data;
        //     const session: UserSession = validateApiResponse(
        //       response,
        //       schemaUserSession
        //     );

        //     // Set token expiration 30 minutes before actual expiry
        //     const expireDateAccessToken = new Date(
        //       session.authTokens.expiresAt
        //     );
        //     expireDateAccessToken.setMinutes(
        //       expireDateAccessToken.getMinutes() - 30
        //     );

        //     const expireDateRefreshToken = new Date(
        //       session.authTokens.refreshExpiresAt
        //     );
        //     expireDateRefreshToken.setMinutes(
        //       expireDateRefreshToken.getMinutes() - 30
        //     );

        //     user.email = session.user.email;
        //     user.username = session.user.username;
        //     user.role = session.user.role;
        //     user.authTokens = {
        //       accessToken: encryptedToken,
        //       refreshToken: encryptedRefreshToken,
        //       expiresAt: expireDateAccessToken.getTime(),
        //       refreshExpiresAt: expireDateRefreshToken.getTime(),
        //     };

        //     return true;
        //   } else {
        //     return false;
        //   }
        // } catch (error: unknown) {
        //   console.log("error", error);
        //   return false;
        // }
      }
      //---------------------------------------------------------------------------------------------------------------

      return true;
    },
    // Handle JWT token creation and updates
    async jwt({
      token,
      user,
      trigger,
      session,
    }: {
      token: JWT;
      user?: User;
      trigger?: unknown;
      session?: Session;
    }) {
      // console.log("user", user);
      if (user) {
        token = {
          ...token,
          ...user,
          username: user.username ?? "",
          image: user.image ?? "",
          email: user.email ?? "",
          user: user,
        };
      }
      if (trigger === "update" && session) {
        token = {
          ...token,
          ...session,
        };
      }
      return token;
    },
    // Attach token data to session
    async session({ session, token }: { session: Session; token: JWT }) {
      if (token) {
        session = {
          ...session,
          ...token,
        };
      }
      return session;
    },
  },
} satisfies NextAuthConfig;

export const {
  handlers,
  auth,
  signIn,
  signOut,
  unstable_update: update,
} = NextAuth(config);
