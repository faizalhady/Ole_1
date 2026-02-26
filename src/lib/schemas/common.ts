import { z } from "zod";

// Pagination schema (for API requests)
export const paginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

// Paginated response schema (generic wrapper)
export const paginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    items: z.array(itemSchema),
    pagination: z.object({
      page: z.number(),
      limit: z.number(),
      total: z.number(),
      totalPages: z.number(),
      hasNext: z.boolean(),
      hasPrev: z.boolean(),
    }),
  });

// API error schema
export const apiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.record(z.unknown()).optional(),
  timestamp: z.string().datetime().optional(),
});

// ID param schema (for route params)
export const idParamSchema = z.object({
  id: z.string().min(1, "ID is required"),
});

// Search/filter schema
export const searchSchema = z.object({
  q: z.string().optional(),
  filters: z.record(z.string()).optional(),
});

// Infer types
export type PaginationInput = z.infer<typeof paginationSchema>;
export type ApiError = z.infer<typeof apiErrorSchema>;
export type IdParam = z.infer<typeof idParamSchema>;
export type SearchInput = z.infer<typeof searchSchema>;

// Helper type for paginated responses
export type PaginatedResponse<T> = {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
};
