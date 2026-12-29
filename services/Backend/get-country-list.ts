"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

interface CountryListItem {
  _id: string;
  name: string;
  dialCode?: string;
}

interface CountryListResponse {
  data: CountryListItem[];
}

export async function getCountryList(): Promise<CountryListResponse> {
  const response = await musicPlayerFetch(
    `${BackendConstants.COUNTRY.LIST}?limit=50`,
  );
  return response;
}
