export const musicPlayerFetch = async (url: string, token?: string) => {
  const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_API_URL;
  const finalUrl = `${BASE_URL}${url}`;

  const res = await fetch(finalUrl, {
    headers: {
      Authorization: `Bearer ${token ?? ""}`,
      "Content-Type": "application/json",
    },
  });

  const text = await res.text(); // always read as text first
  let data;

  try {
    data = JSON.parse(text); // try parse JSON
  } catch (err) {
    // fallback if backend returned plain text
    data = { status: res.status, message: text };
  }

  // attach status code for frontend checks
  if (!res.ok && !data.status) {
    data.status = res.status;
  }

  return data;
};