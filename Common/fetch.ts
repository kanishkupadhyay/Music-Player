import { headers } from "next/headers";
import { BackendConstants } from "@/Common/backend-constants";

export const musicPlayerFetch = async <T>(
  url: string,
  token?: string,
): Promise<T> => {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol =
    requestHeaders.get("x-forwarded-proto")?.split(",")[0] ?? "http";
  const origin = host
    ? `${protocol}://${host}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : `http://localhost:${process.env.PORT ?? 3000}`;
  const finalUrl = new URL(
    `${BackendConstants.API_BASE}${url}`,
    origin,
  ).toString();

  const res = await fetch(finalUrl, {
    headers: {
      Authorization: `Bearer ${token ?? ""}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const text = await res.text();
  let data: unknown;

  try {
    data = JSON.parse(text);
  } catch {
    data = { status: res.status, message: text };
  }

  if (!res.ok && isRecord(data) && !("status" in data)) {
    data.status = res.status;
  }

  return data as T;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}