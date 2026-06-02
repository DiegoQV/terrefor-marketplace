export const generateMinutaHTML = (data: {
  buyerName: string;
  sellerName: string;
  propertyTitle: string;
  propertyLocation: string;
  propertyArea: number;
  price: number;
}) => `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'Times New Roman', Times, serif; line-height: 1.6; color: #333; padding: 40px; }
        .header { text-align: center; margin-bottom: 40px; }
        .title { font-size: 24px; font-weight: bold; text-decoration: underline; }
        .content { text-align: justify; }
        .section-title { font-weight: bold; margin-top: 20px; text-transform: uppercase; }
        .footer { margin-top: 60px; display: flex; justify-content: space-between; }
        .signature { border-top: 1px solid #000; width: 200px; text-align: center; padding-top: 10px; }
    </style>
</head>
<body>
    <div class="header">
        <h1 class="title">MINUTA DE COMPRAVENTA DE BIEN INMUEBLE</h1>
    </div>

    <div class="content">
        <p>Señor Notario:</p>
        <p>Sírvase extender en su registro de Escrituras Públicas una de <strong>COMPRAVENTA</strong> que celebran:</p>
        
        <p><strong>EL VENDEDOR:</strong> ________________________________, identificado con DNI ___________, domiciliado en _______________________.</p>
        <p><strong>EL COMPRADOR:</strong> ${data.buyerName.toUpperCase()}, identificado con DNI ___________, domiciliado en _______________________.</p>

        <div class="section-title">PRIMERA: ANTECEDENTES</div>
        <p>EL VENDEDOR es propietario del terreno denominado "${data.propertyTitle}", ubicado en ${data.propertyLocation}, con un área total de ${data.propertyArea} m², debidamente inscrito en la Partida Electrónica N° ___________ del Registro de Propiedad Inmueble de ___________.</p>

        <div class="section-title">SEGUNDA: OBJETO DEL CONTRATO</div>
        <p>Por la presente minuta, EL VENDEDOR da en venta real y enajenación perpetua a favor de EL COMPRADOR, el inmueble descrito en la cláusula anterior.</p>

        <div class="section-title">TERCERA: PRECIO Y FORMA DE PAGO</div>
        <p>El precio pactado por las partes de común acuerdo es de <strong>USD ${data.price.toLocaleString('en-US')}</strong> (Cincuenta mil con 00/100 dólares americanos), el cual será cancelado mediante cheque de gerencia no negociable a la firma de la Escritura Pública.</p>

        <div class="section-title">CUARTA: SITUACIÓN LEGAL</div>
        <p>EL VENDEDOR declara que el inmueble se encuentra libre de cargas, gravámenes o cualquier medida judicial o extrajudicial que limite su derecho de propiedad.</p>
    </div>

    <div class="footer">
        <div class="signature">
            <p>EL VENDEDOR</p>
            <p>${data.sellerName}</p>
        </div>
        <div class="signature">
            <p>EL COMPRADOR</p>
            <p>${data.buyerName}</p>
        </div>
    </div>
</body>
</html>
`;
