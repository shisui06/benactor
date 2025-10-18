import { Status } from "./statusCode.js";

export const zodValidatorError = (result: any, c: any) => {
  if (!result.success) {
    return c.json(
      {
        success: false,
        error: result.error.flatten().fieldErrors,
      },
      Status.UNPROCESSABLE_ENTITY,
    );
  }
};
