import { NextResponse } from "next/server";

// Optional: force dynamic (no caching)
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const res = await fetch("https://fakestoreapi.com/products", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("API Route Error:", error);

    // Fallback response
    return NextResponse.json(
      { message: "Failed to fetch products", data: [] },
      { status: 500 }
    );
  }
}