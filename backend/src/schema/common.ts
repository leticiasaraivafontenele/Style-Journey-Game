import { z } from "zod";
import { format, messages } from "../locale/pt-BR.js";

export const idParam = (field: string) => {
  const message = format(messages.validation.invalid, { field });
  return z.coerce.number({ invalid_type_error: message }).int(message).positive(message);
};
