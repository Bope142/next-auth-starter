"use server";

import {
  IActionError,
  IActionSuccess,
} from "@/interfaces/interface.result-actions";
import { handleServerActionError } from "@/libs/handleServerActionError";
import { actionClient } from "@/libs/safeAction";
import { schemaRegisterUser } from "@/validators/auth/validator.register-user";

/**
 * Registers a new user by sending their credentials to the API.
 *
 * This action uses validated input based on the `schemaRegisterUser` schema.
 *
 * @param {Object} parsedInput - The validated user registration data (username, email, password).
 * @returns {Promise<IActionSuccess | IActionError>} An object indicating success, or containing an error message.
 *
 * Example usage:
 *
 * const result = await registerUser({ username: 'alice', email: 'alice@mail.com', password: 'secret123' });
 * if (result.success) {
 *   // Registration successful
 * } else {
 *   // Handle error, result.error contains the message
 * }
 */
export const registerUser = actionClient
  .inputSchema(schemaRegisterUser)
  .action(async ({ parsedInput }): Promise<IActionSuccess | IActionError> => {
    try {
      console.log("parsedInput", parsedInput);

      // TODO: Uncomment this when the API is ready
      //   await callApiWithToken(
      //     "",
      //     `${ENV.API_BASE_URL}auth/register/`,
      //     parsedInput,
      //     "POST",
      //     false
      //   );

      return {
        success: true,
      };
    } catch (error) {
      return {
        success: false,
        error: handleServerActionError(error).error,
      };
    }
  });
