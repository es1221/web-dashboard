import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://api.quotable.io/random", {
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch quote" },
        { status: res.status }
      );
    }

    const data = await res.json();

    return NextResponse.json({
      content: data.content,
      author: data.author,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch quote" },
      { status: 500 }
    );
  }
}
