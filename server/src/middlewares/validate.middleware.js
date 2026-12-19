import { ApiError } from "../utils/api-error.js";


export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const allErrors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
      code: issue.code,
    }));

    const firstErrorMessage = allErrors[0]?.message || "Validation failed";

    return next(new ApiError(400, firstErrorMessage, allErrors));
  }

  req.body = result.data;

  next();
};
