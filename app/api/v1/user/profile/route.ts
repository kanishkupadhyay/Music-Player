import { internalServerError, textResponse } from "@/backend/common/api";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/backend/common/api-auth";
import { connectToDatabase } from "@/backend/common/database";
import StatusCodes from "@/backend/common/status-codes";
import { User } from "@/backend/models/user";

export const runtime = "nodejs";

export async function PATCH(request: Request) {
  const authenticatedUser = getAuthenticatedUser(request);
  if (!authenticatedUser) {
    return unauthorizedResponse();
  }

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return textResponse("Invalid request body.", StatusCodes.BAD_REQUEST);
    }

    const firstName = stringField(body, "firstName");
    const lastName = stringField(body, "lastName");
    if (!firstName || firstName.length > 100 || lastName.length > 100) {
      return textResponse(
        "First name is required and names must be 100 characters or fewer.",
        StatusCodes.BAD_REQUEST,
      );
    }

    const updates: {
      firstName: string;
      lastName: string;
      imageUrl?: string;
    } = { firstName, lastName };

    if ("imageUrl" in body) {
      if (typeof body.imageUrl !== "string" || body.imageUrl.length > 2048) {
        return textResponse(
          "Invalid profile image URL.",
          StatusCodes.BAD_REQUEST,
        );
      }

      const imageUrl = body.imageUrl.trim();
      if (imageUrl) {
        try {
          if (new URL(imageUrl).protocol !== "https:") {
            return textResponse(
              "Profile image URL must use HTTPS.",
              StatusCodes.BAD_REQUEST,
            );
          }
        } catch {
          return textResponse(
            "Invalid profile image URL.",
            StatusCodes.BAD_REQUEST,
          );
        }
      }
      updates.imageUrl = imageUrl;
    }

    await connectToDatabase();
    const updatedUser = await User.findByIdAndUpdate(
      authenticatedUser.userId,
      { $set: updates },
      { new: true, runValidators: true },
    ).select("firstName lastName email imageUrl isAdmin");

    if (!updatedUser) {
      return textResponse("User not found.", StatusCodes.NOT_FOUND);
    }

    return Response.json(updatedUser);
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
