import { textResponse, internalServerError } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import ResultErrorCodes from "@/backend/common/error-codes";
import StatusCodes from "@/backend/common/status-codes";
import SingerRepository from "@/backend/repositories/singer.repository";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await context.params;
    await connectToDatabase();
    const singer = await new SingerRepository().getSingerDetailsBySlug(slug);

    if (!singer) {
      return textResponse(
        ResultErrorCodes.SingerSlugIsInvalid,
        StatusCodes.NOT_FOUND,
      );
    }

    return Response.json(singer);
  } catch (error) {
    return internalServerError(error);
  }
}
