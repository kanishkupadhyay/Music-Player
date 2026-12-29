import { cookies } from "next/headers";

export async function POST() {
  cookies().delete("authToken");
  return Response.json({ success: true });
}
