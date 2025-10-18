import { z} from "zod";

export const selectById = z.object({
    id: z.string(),
  });
