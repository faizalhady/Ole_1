// Re-export all schema types for convenience
export type {
  // Auth types
  LoginInput,
  RegisterInput,
  Session,
  AuthResponse,
  User,
  UserRole,
  // User types
  UpdateProfileInput,
  ChangePasswordInput,
  UserPreferences,
  // Common types
  PaginationInput,
  ApiError,
  IdParam,
  SearchInput,
  PaginatedResponse,
} from "../lib/schemas";

// Additional utility types

/**
 * Make certain properties required
 */
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Make certain properties optional
 */
export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/**
 * Extract the resolved type from a Promise
 */
export type Awaited<T> = T extends Promise<infer U> ? U : T;

/**
 * Type for async function
 */
export type AsyncFunction<T = void> = () => Promise<T>;

/**
 * Type for route params
 */
export type RouteParams<T extends string> = {
  [K in T]: string;
};

/**
 * Type for API response wrapper
 */
export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
};
