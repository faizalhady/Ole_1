import { useCallback, useState } from "react";
import type { ZodSchema, ZodError } from "zod";

interface UseFormOptions<T> {
  schema: ZodSchema<T>;
  onSubmit: (data: T) => Promise<void> | void;
}

interface UseFormReturn<T> {
  errors: Partial<Record<keyof T, string>>;
  isSubmitting: boolean;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  setFieldError: (field: keyof T, message: string) => void;
  clearErrors: () => void;
}

/**
 * Hook for form handling with Zod validation
 */
export function useForm<T extends Record<string, unknown>>({
  schema,
  onSubmit,
}: UseFormOptions<T>): UseFormReturn<T> {
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setErrors({});
      setIsSubmitting(true);

      const formData = new FormData(e.currentTarget);
      const data: Record<string, unknown> = {};

      formData.forEach((value, key) => {
        data[key] = value;
      });

      try {
        const validated = schema.parse(data);
        await onSubmit(validated);
      } catch (error) {
        if ((error as ZodError).errors) {
          const zodError = error as ZodError;
          const fieldErrors: Partial<Record<keyof T, string>> = {};
          zodError.errors.forEach((err) => {
            if (err.path[0]) {
              fieldErrors[err.path[0] as keyof T] = err.message;
            }
          });
          setErrors(fieldErrors);
        } else {
          // Re-throw non-Zod errors
          throw error;
        }
      } finally {
        setIsSubmitting(false);
      }
    },
    [schema, onSubmit]
  );

  const setFieldError = useCallback((field: keyof T, message: string) => {
    setErrors((prev) => ({ ...prev, [field]: message }));
  }, []);

  const clearErrors = useCallback(() => {
    setErrors({});
  }, []);

  return {
    errors,
    isSubmitting,
    handleSubmit,
    setFieldError,
    clearErrors,
  };
}

export default useForm;
