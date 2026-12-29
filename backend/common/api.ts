export function internalServerError(error: unknown): Response {
  console.error("API request failed:", error);
  return Response.json(
    { message: "Internal Server Error" },
    { status: 500 },
  );
}

export function textResponse(
  message: string,
  status = 200,
): Response {
  return new Response(message, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

