export type ActivityLog = {
  id: string;
  timestamp: string;
  message: string;
  type: "PHASE_CHANGE" | "DOCUMENT_UPLOAD" | "COMMENT";
  targetUser: string;
};

export const getNotificationMessage = (phase: string, propertyName: string) => {
  const messages: Record<string, string> = {
    "VALIDACION_LEGAL": "🏛️ Tu trámite para '${propertyName}' ha iniciado la Fase de Validación Legal. Estamos verificando los documentos en SUNARP.",
    "FIRMA_MINUTA": "✍️ ¡Buenas noticias! La Minuta para '${propertyName}' está lista. Por favor, coordina la firma con nuestro equipo.",
    "PAGO_IMPUESTOS": "💰 El trámite de '${propertyName}' ha pasado a la fase de Pago de Impuestos (Alcabala/Impuesto a la Renta).",
    "NOTARIA": "🖋️ ¡Fase Final! Tu trámite de '${propertyName}' ya se encuentra en Notaría para la Escritura Pública.",
  };

  return messages[phase] || "Tu trámite ha avanzado a la siguiente fase.";
};

export const simulateSendNotification = (phase: string, propertyName: string, userPhone: string) => {
  const message = getNotificationMessage(phase, propertyName);
  
  console.log(`[SIMULATED WHATSAPP TO ${userPhone}]: ${message}`);
  
  return {
    success: true,
    messageSent: message,
    timestamp: new Date().toISOString()
  };
};
