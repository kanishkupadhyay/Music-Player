import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { internalServerError, textResponse } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import ResultErrorCodes from "@/backend/common/error-codes";
import StatusCodes from "@/backend/common/status-codes";
import UserRepository from "@/backend/repositories/user.repository";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return textResponse("Invalid request body.", StatusCodes.BAD_REQUEST);
    }

    const email = stringField(body, "email");
    const password =
      typeof body.password === "string" ? body.password : "";
    if (!email) {
      return textResponse(ResultErrorCodes.EmailIsRequired, StatusCodes.BAD_REQUEST);
    }
    if (!password) {
      return textResponse(ResultErrorCodes.PasswordIsRequired, StatusCodes.BAD_REQUEST);
    }

    await connectToDatabase();
    const user = await new UserRepository().findOne("email", email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return textResponse(
        ResultErrorCodes.InvalidCredentials,
        StatusCodes.UNAUTHORIZED,
      );
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("Missing JWT_SECRET in environment.");
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        isAdmin: user.isAdmin === true,
      },
      secret,
      { expiresIn: "1d" },
    );
    const publicUser = user.toObject();
    delete publicUser.password;

    return Response.json({ token, user: publicUser }, { status: StatusCodes.OK });
  } catch (error) {
    return internalServerError(error);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function stringField(body: Record<string, unknown>, key: string): string {
  return typeof body[key] === "string" ? body[key].trim() : "";
}
