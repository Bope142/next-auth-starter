"use client";

import {
  useCustomMutation,
  MutationResult,
} from "@/hooks/common/use-mutation/hook.use-mutation";
import { registerUser } from "@/services/auth/register/service.register-user";
import { RegisterUser } from "@/validators/auth/validator.register-user";
import { IActionSuccess } from "@/interfaces/interface.result-actions";

// Type pour les paramètres supplémentaires
export interface RegisterUserOptions {
  onSuccessCallback?: (
    data: MutationResult<IActionSuccess>,
    userData: RegisterUser
  ) => void;
}

/**
 * Custom hook to register a new user.
 *
 * This hook wraps the `useCustomMutation` hook to handle user registration
 * using the `registerUser` service function. It provides success and error messages,
 * invalidates relevant queries upon success, and allows an optional callback to be executed
 * after a successful registration.
 *
 * @param options - Optional configuration object.
 *   - onSuccessCallback: Function called after a successful user registration.
 *
 * @returns The mutation result object from `useCustomMutation`.
 *
 * @example
 * ```tsx
 * const { mutate: register, isPending } = useRegisterUser({
 *   onSuccessCallback: (data, userData) => {
 *     console.log("User registered:", userData);
 *     router.push("/login");
 *   }
 * });
 *
 * // Usage
 * register({
 *   username: "john_doe",
 *   email: "john@example.com",
 *   password: "securePassword123"
 * });
 * ```
 */
export const useRegisterUser = (options?: RegisterUserOptions) => {
  return useCustomMutation<IActionSuccess, RegisterUser>({
    mutationFn: registerUser,
    messages: {
      success: "Account created successfully! You can now sign in.",
      error:
        "An error occurred during registration. Please try again later or contact support if the problem persists.",
    },
    onSuccess: (
      data: MutationResult<IActionSuccess>,
      variables: RegisterUser
    ) => {
      if (options?.onSuccessCallback) {
        options.onSuccessCallback(data, variables);
      }
    },
  });
};
