import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";

export async function requireAdminPageAccess(): Promise<void> {
  const token = (await cookies()).get("authToken")?.value;
  if (!token) {
    redirect("/login");
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Missing JWT_SECRET in environment.");
  }

  let decoded: string | jwt.JwtPayload;
  try {
    decoded = jwt.verify(token, secret);
  } catch {
    redirect("/login");
  }

  if (typeof decoded === "string" || decoded.isAdmin !== true) {
    redirect("/");
  }
}
