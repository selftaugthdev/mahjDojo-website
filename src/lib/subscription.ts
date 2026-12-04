import { z } from "zod";

export const subscribeSchema = z.object({
  email: z.email().max(254),
  source: z.enum(["app-waitlist", "newsletter"]),
  consent: z.literal(true)
});
