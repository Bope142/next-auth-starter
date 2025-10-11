"use server";
import { getSession } from "@/libs/session";
import { verifyBearerToken } from "@/libs/verifyBearerToken";
import { NextResponse, NextRequest } from "next/server";

/**
 * Retrieves the token from the request or session.
 *
 * This function attempts to get the token from the session. If the session is not available,
 * it verifies the bearer token from the request. If the verification fails, it returns a
 * NextResponse error response.
 *
 * @param req - The incoming request object.
 * @returns A promise that resolves to a string token or a NextResponse error response.
 */
export async function getToken(
  req: NextRequest
): Promise<string | NextResponse> {
  const session = await getSession();

  if (!session) {
    const tokenOrErrorResponse = verifyBearerToken(req);
    if (tokenOrErrorResponse instanceof NextResponse) {
      return tokenOrErrorResponse;
    }
    return tokenOrErrorResponse;
  }
  return session.authTokens.accessToken;
}
