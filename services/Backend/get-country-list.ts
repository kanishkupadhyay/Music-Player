"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

export async function getCountryList() {
  const response = await musicPlayerFetch(
    `${BackendConstants.COUNTRY.LIST}?limit=50`,
  );
  return response;
}
