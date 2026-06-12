import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // TODO: Replace with actual database queries
    const serviceTypes = [
      {
        id: "1",
        name: "3PL Services",
        description: "Third-party logistics services",
      },
      {
        id: "2",
        name: "Warehouse Space",
        description: "Leased warehouse space rental",
      },
      {
        id: "3",
        name: "Manpower Provided",
        description: "Labor services for warehouse operations",
      },
    ];

    return NextResponse.json(serviceTypes);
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

    // TODO: Validate and save service type to database
    const newServiceType = {
      id: Math.random().toString(),
      ...body,
      createdAt: new Date(),
    };

    return NextResponse.json(newServiceType, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
