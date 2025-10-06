import { z } from "zod";
export const Member = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string(),
});
export const WatchSlot = z.object({
  id: z.string(),
  date: z.string(),
  memberId: z.string(),
});
