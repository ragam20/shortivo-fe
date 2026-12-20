import { privateApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import { z } from "zod";

export const createLinkInputSchema = z.object({
  title: z.string().optional(),
  url: z
    .string()
    .trim()
    .refine((val) => {
      try {
        const url = new URL(val);
        return /^https?:\/\//i.test(val) && !!url.hostname;
      } catch {
        return false;
      }
    }, "Enter a full URL starting with https:// or http://"),
  description: z.string().optional(),
});
export type createLinkInput = z.infer<typeof createLinkInputSchema>;
export const createLink = async (
  data: createLinkInput,
): Promise<ApiResponse<boolean>> => {
  return await privateApi.post("/links", data);
};
