import type { RpcStatusCode } from "@/lib/types";

/** One source of truth for how each RPC response status is explained to the user. */
export const STATUS_INFO: Record<
  RpcStatusCode,
  { label: string; tone: "success" | "warning" | "danger"; title: string; description: string }
> = {
  200: {
    label: "200 OK",
    tone: "success",
    title: "Success",
    description: "The request was processed successfully.",
  },
  401: {
    label: "401 Unauthorized",
    tone: "warning",
    title: "Your API key isn't valid",
    description: "The key is missing, mistyped or has been revoked. Check the key you're sending or create a new one.",
  },
  429: {
    label: "429 Too Many Requests",
    tone: "warning",
    title: "Rate limit reached",
    description: "You've sent too many requests in a short time. Wait a moment and retry, ideally with exponential backoff.",
  },
  500: {
    label: "500 Internal Server Error",
    tone: "danger",
    title: "Something went wrong on our side",
    description: "This isn't caused by your request. It's usually temporary, so retrying shortly should work.",
  },
};
