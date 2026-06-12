import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // TODO: Replace with actual database queries
    const customers = [
      {
        id: "1",
        name: "Netfra Private Limited",
        industry: "Logistics",
        revenue: 150000,
        status: "active",
      },
    ];

    return NextResponse.json(customers);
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

    // TODO: Validate and save customer to database
    const newCustomer = {
      id: Math.random().toString(),
      ...body,
      createdAt: new Date(),
    };

    return NextResponse.json(newCustomer, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
