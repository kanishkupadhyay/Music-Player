import { internalServerError } from "@/backend/common/api";
import {
  forbiddenResponse,
  getAuthenticatedUser,
  isAdminUser,
  unauthorizedResponse,
} from "@/backend/common/api-auth";
import cloudinary from "@/backend/cloudinary/cloudinary";

export const runtime = "nodejs";

const uploadConfigurations = {
  userImage: { folder: "users", resourceType: "image" },
  singerImage: { folder: "singers", resourceType: "image" },
  songAudio: { folder: "songs/audio", resourceType: "video" },
  songCover: { folder: "songs/covers", resourceType: "image" },
} as const;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (
      !body ||
      typeof body !== "object" ||
      !("kind" in body) ||
      typeof body.kind !== "string" ||
      !Object.hasOwn(uploadConfigurations, body.kind)
    ) {
      return Response.json({ message: "Invalid upload kind." }, { status: 400 });
    }

    if (body.kind !== "userImage") {
      const user = getAuthenticatedUser(request);
      if (!user) {
        return unauthorizedResponse();
      }
      if (!(await isAdminUser(user.userId))) {
        return forbiddenResponse();
      }
    }

    const { folder, resourceType } =
      uploadConfigurations[body.kind as keyof typeof uploadConfigurations];
    const apiKey = process.env.API_KEY;
    const cloudName = process.env.CLOUD_NAME;
    const apiSecret = process.env.API_SECRET;
    if (!apiKey || !cloudName || !apiSecret) {
      throw new Error("Missing Cloudinary configuration.");
    }

    const timestamp = Math.floor(Date.now() / 1000);
    const signature = cloudinary.utils.api_sign_request(
      { folder, timestamp },
      apiSecret,
    );

    return Response.json({
      apiKey,
      cloudName,
      folder,
      resourceType,
      signature,
      timestamp,
    });
  } catch (error) {
    return internalServerError(error);
  }
}
