import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // TODO: Replace with actual database queries
    const warehouses = [
      {
        id: "1",
        name: "Mumbai Central WH",
        totalSize: 50000,
        bookedSize: 35000,
        ratePerSqft: 25,
        owner: "ABC Logistics",
        active: true,
      },
    ];

    return NextResponse.json(warehouses);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // TODO: Validate and save warehouse to database
    const newWarehouse = {
      id: Math.random().toString(),
      ...body,
      createdAt: new Date(),
    };

    return NextResponse.json(newWarehouse, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
