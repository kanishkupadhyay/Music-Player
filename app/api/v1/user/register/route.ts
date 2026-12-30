import { internalServerError, textResponse } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import { checkIsValidEmail } from "@/backend/common/utils";
import ResultErrorCodes from "@/backend/common/error-codes";
import StatusCodes from "@/backend/common/status-codes";
import CountryRepository from "@/backend/repositories/country.repository";
import UserRepository from "@/backend/repositories/user.repository";
import seedAdmin from "@/backend/seeder/admin.seeder";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return textResponse("Invalid request body.", StatusCodes.BAD_REQUEST);
    }

    const firstName = stringField(body, "firstName");
    const lastName = stringField(body, "lastName");
    const email = stringField(body, "email");
    const password =
      typeof body.password === "string" ? body.password : "";
    const countryCode = stringField(body, "countryCode");
    const phone = stringField(body, "phone");
    const imageUrl = stringField(body, "imageUrl");

    const requiredFields = [
      [firstName, ResultErrorCodes.FirstNameIsRequired],
      [email, ResultErrorCodes.EmailIsRequired],
      [password, ResultErrorCodes.PasswordIsRequired],
      [countryCode, ResultErrorCodes.CountryCodeIsRequired],
      [phone, ResultErrorCodes.PhoneNumberIsRequired],
    ] as const;
    const missingField = requiredFields.find(([value]) => !value);
    if (missingField) {
      return textResponse(missingField[1], StatusCodes.BAD_REQUEST);
    }
    if (!checkIsValidEmail(email)) {
      return textResponse(ResultErrorCodes.EmailIsNotValid, StatusCodes.BAD_REQUEST);
    }
    if (!/^\d{10}$/.test(phone)) {
      return textResponse(
        ResultErrorCodes.PhoneNumberIsInvalid,
        StatusCodes.BAD_REQUEST,
      );
    }

    await connectToDatabase();
    const userRepository = new UserRepository();
    if (await userRepository.findByFieldName("email", email)) {
      return textResponse(
        ResultErrorCodes.UserAlreadyExistsWithThisEmail,
        StatusCodes.BAD_REQUEST,
      );
    }

    if (!(await new CountryRepository().findByFieldName("dialCode", countryCode))) {
      return textResponse(
        ResultErrorCodes.CountryCodeDoesNotExist,
        StatusCodes.BAD_REQUEST,
      );
    }

    await userRepository.createUser({
      firstName,
      lastName,
      email,
      password,
      countryCode,
      phone,
      ...(imageUrl ? { imageUrl } : {}),
    });
    await seedAdmin();

    return textResponse("User registered Successfully!!");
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
