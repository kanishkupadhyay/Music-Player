import { internalServerError, textResponse } from "@/backend/common/api";
import {
  forbiddenResponse,
  getAuthenticatedUser,
  isAdminUser,
  unauthorizedResponse,
} from "@/backend/common/api-auth";
import { connectToDatabase } from "@/backend/common/database";
import ResultErrorCodes from "@/backend/common/error-codes";
import StatusCodes from "@/backend/common/status-codes";
import SingerFactory from "@/backend/factories/singer.factory";
import SingerRepository from "@/backend/repositories/singer.repository";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const singers = await new SingerRepository().getSingers(query);
    return Response.json(singers);
  } catch (error) {
    return internalServerError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = getAuthenticatedUser(request);
    if (!user) {
      return unauthorizedResponse();
    }
    if (!(await isAdminUser(user.userId))) {
      return forbiddenResponse();
    }

    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return textResponse("Invalid request body.", StatusCodes.BAD_REQUEST);
    }

    const name = stringField(body, "name");
    const stageName = stringField(body, "stageName");
    const slug = stringField(body, "slug");
    const bio = stringField(body, "bio");
    const country = stringField(body, "country");
    const createdBy = stringField(body, "createdBy");
    const profileImage = stringField(body, "profileImage");
    const socialLinks = isRecord(body.socialLinks) ? body.socialLinks : {};
    const instagram = isRecord(socialLinks.instagram)
      ? socialLinks.instagram
      : {};
    const genres = Array.isArray(body.genres) ? body.genres : [];

    const requiredFields = [
      [name, ResultErrorCodes.SingerNameIsRequired],
      [stageName, ResultErrorCodes.StageNameIsRequired],
      [bio, ResultErrorCodes.BioIsRequired],
      [slug, ResultErrorCodes.SlugIsRequired],
      [instagram.username, ResultErrorCodes.InstagramUsernameIsRequired],
      [createdBy, ResultErrorCodes.UserIdIsRequired],
    ] as const;
    const missingField = requiredFields.find(([value]) => !value);
    if (missingField) {
      return textResponse(missingField[1], StatusCodes.BAD_REQUEST);
    }
    if (!profileImage) {
      return textResponse(
        ResultErrorCodes.ProfileImageIsRequired,
        StatusCodes.BAD_REQUEST,
      );
    }
    if (!genres.every((genre) => typeof genre === "string")) {
      return textResponse("Genres must be a string array.", StatusCodes.BAD_REQUEST);
    }

    await connectToDatabase();
    const singerRepository = new SingerRepository();
    if (await singerRepository.checkIfSlugAlreadyExists(slug)) {
      return textResponse(
        ResultErrorCodes.SlugAlreadyExists,
        StatusCodes.BAD_REQUEST,
      );
    }

    const singer = await singerRepository.createSinger({
      name,
      stageName,
      slug,
      bio,
      profileImage,
      genres,
      country,
      socialLinks,
      createdBy,
    });

    return Response.json(SingerFactory.fromEntity(singer));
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
