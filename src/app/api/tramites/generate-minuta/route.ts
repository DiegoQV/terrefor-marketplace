import { NextResponse } from "next/server";
import { generateMinutaHTML } from "@/lib/templates/minuta";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { buyerName, sellerName, propertyTitle, propertyLocation, propertyArea, price } = body;

    if (!buyerName || !sellerName || !propertyTitle) {
      return NextResponse.json({ error: "Faltan datos obligatorios" }, { status: 400 });
    }

    const html = generateMinutaHTML({
      buyerName,
      sellerName,
      propertyTitle,
      propertyLocation,
      propertyArea,
      price
    });

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition": `attachment; filename=minuta_${propertyTitle.replace(/\s+/g, "_")}.html`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
