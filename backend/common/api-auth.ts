import jwt from "jsonwebtoken";
import { connectToDatabase } from "./database.ts";
import { User } from "../models/user.ts";

export interface AuthenticatedUser {
  userId: string;
  email?: string;
}

export function getAuthenticatedUser(
  request: Request,
): AuthenticatedUser | null {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("Missing JWT_SECRET in environment.");
  }

  try {
    const decoded = jwt.verify(authorization.slice("Bearer ".length), secret);
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      typeof decoded.userId !== "string"
    ) {
      return null;
    }

    return {
      userId: decoded.userId,
      email: typeof decoded.email === "string" ? decoded.email : undefined,
    };
  } catch {
    return null;
  }
}

export function unauthorizedResponse(): Response {
  return new Response("You are not authorized", {
    status: 401,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export function forbiddenResponse(): Response {
  return new Response("You do not have permission to perform this action", {
    status: 403,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function isAdminUser(userId: string): Promise<boolean> {
  await connectToDatabase();
  const user = await User.findById(userId).select("isAdmin").lean();
  return user?.isAdmin === true;
}
