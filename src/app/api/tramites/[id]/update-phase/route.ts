import { NextResponse } from "next/server";
import { simulateSendNotification } from "@/lib/notifications";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();
    const { newPhase, propertyName, userPhone } = body;

    // Simulación de actualización en la base de datos
    console.log(`[DB UPDATE]: Trámite ${id} actualizado a ${newPhase}`);

    // Generar alerta/notificación
    const notification = simulateSendNotification(newPhase, propertyName, userPhone);

    return NextResponse.json({
      success: true,
      updatedId: id,
      newPhase,
      notificationSent: notification.messageSent
    });
  } catch (error) {
    return NextResponse.json({ error: "Error al actualizar fase" }, { status: 500 });
  }
}
