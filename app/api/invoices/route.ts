import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // TODO: Replace with actual database queries
    const invoices = [
      {
        id: "1",
        invoiceId: "INV-001",
        invoiceType: "customer",
        customerId: "CUST-001",
        warehouseId: "WH-001",
        month: "June",
        totalValue: 5000,
        status: "approved",
      },
    ];

    return NextResponse.json(invoices);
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

    // TODO: Validate and save invoice to database
    const newInvoice = {
      id: Math.random().toString(),
      ...body,
      createdAt: new Date(),
      status: "draft",
    };

    return NextResponse.json(newInvoice, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
