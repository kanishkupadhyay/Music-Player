import { Country } from "../models/countries.ts";

const countries = [
  {
    name: "India",
    code: "IN",
    dialCode: "+91",
    currency: "Indian Rupee",
    currencyCode: "INR",
    flagUrl: "https://flagcdn.com/w320/in.png",
  },
  {
    name: "United States",
    code: "US",
    dialCode: "+1",
    currency: "US Dollar",
    currencyCode: "USD",
    flagUrl: "https://flagcdn.com/w320/us.png",
  },
  {
    name: "United Kingdom",
    code: "GB",
    dialCode: "+44",
    currency: "Pound Sterling",
    currencyCode: "GBP",
    flagUrl: "https://flagcdn.com/w320/gb.png",
  },
];

const seedCountries = async () => {
  const count = await Country.countDocuments();

  if (count > 0) {
    return;
  }

  await Country.insertMany(countries);
};

export default seedCountries;
