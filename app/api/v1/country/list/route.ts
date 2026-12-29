import { internalServerError } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import CountryRepository from "@/backend/repositories/country.repository";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    await connectToDatabase();
    const query = Object.fromEntries(new URL(request.url).searchParams);
    const countries = await new CountryRepository().getAllCountries(query);
    return Response.json(countries);
  } catch (error) {
    return internalServerError(error);
  }
}
