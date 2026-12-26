
export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("text" in body) ||
      typeof body.text !== "string"
    ) {
      return Response.json(
        { error: "Please provide a valid string" },
        { status: 400 }
      );
    }

    const result = body.text.toUpperCase();

    return Response.json({
      result
    });

  } catch {
    return Response.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
