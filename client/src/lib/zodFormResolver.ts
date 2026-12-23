import type { FieldErrors, FieldValues, Resolver } from "react-hook-form";

interface SafeParseIssue {
  path: PropertyKey[];
  code?: string;
  message: string;
}

interface SafeParseSchema<T> {
  safeParse: (
    data: unknown
  ) =>
    | { success: true; data: T }
    | {
        success: false;
        error: {
          issues: ReadonlyArray<SafeParseIssue>;
        };
      };
}

/**
 * A small react-hook-form resolver for Zod 4 schemas.
 * (The installed @hookform/resolvers v3 expects Zod v3's internal API.)
 */
export function zodFormResolver<TFieldValues extends FieldValues>(
  schema: SafeParseSchema<TFieldValues>
): Resolver<TFieldValues> {
  return async (values) => {
    const result = schema.safeParse(values);

    if (result.success) {
      return { values: result.data, errors: {} };
    }

    const errors: Record<string, { type: string; message: string }> = {};

    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in errors)) {
        errors[key] = {
          type: issue.code ?? "validation",
          message: issue.message,
        };
      }
    }

    return {
      values: {},
      errors: errors as FieldErrors<TFieldValues>,
    };
  };
}
