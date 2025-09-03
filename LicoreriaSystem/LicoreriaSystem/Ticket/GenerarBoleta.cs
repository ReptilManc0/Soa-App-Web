using System;
using System.Collections.Generic;
using System.IO;
using iTextSharp.text;
using iTextSharp.text.pdf;
using iTextSharp.text.pdf.draw;
using LicoreriaSystem.Entity;

namespace LicoreriaSystem
{
    public class GenerarBoleta
    {
        public void CrearBoleta(string rutaSalida, string rutaLogo,BEBoleta bEBoleta)
        {
            try
            {
                //TAMA�O
                float anchoTicket = 164f; 
                float altoTicket = 380f;   
                Document ticket = new Document(new Rectangle(anchoTicket, altoTicket), 5f, 5f, 5f, 5f); 

                // Crear el archivo PDF en la ruta indicada
                using (FileStream fs = new FileStream(rutaSalida, FileMode.Create))
                {
                    PdfWriter writer = PdfWriter.GetInstance(ticket, fs);
                    ticket.Open();

                    //FUENTE
                    Font font = FontFactory.GetFont("Georgia", 6, Font.NORMAL);  
                    Font boldFont = FontFactory.GetFont("Georgia", 8, Font.BOLD);  
                    LineSeparator line = new LineSeparator(1f, 100f, BaseColor.BLACK, Element.ALIGN_CENTER, -2);

                    // Agregar logo
                    if (File.Exists(rutaLogo))
                    {
                        Image logo = Image.GetInstance(rutaLogo);
                        logo.ScaleToFit(50f, 50f); 
                        logo.Alignment = Image.ALIGN_CENTER;
                        ticket.Add(logo);
                    }

                    // Encabezado del ticket
                    ticket.Add(new Paragraph("THE POINT", boldFont) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Paragraph("RUC: 10476028472", font) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Paragraph("LICORERIA - BAR", font) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Paragraph("Prolongación colon 780", font) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Paragraph("Cel: 985215463", font) { Alignment = Element.ALIGN_CENTER });


                    // Informaci�n general
                    string nro = "NRO: "+bEBoleta.idventa;
                    string dnioruc = "DNI/RUC: "+bEBoleta.desc_num_doc;

                    string nombre = bEBoleta.desc_nombre_cliente == null || bEBoleta.desc_nombre_cliente=="" ?  bEBoleta.desc_razon_social : bEBoleta.desc_nombre_cliente;

                    string cliente = "CLIENTE: "+nombre;
                    string condicionpago = "CONDICION DE PAGO: "+bEBoleta.desc_forma_pago;

                    ticket.Add(new Paragraph("NOTA DE VENTA", boldFont) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Paragraph(nro, boldFont) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Chunk(line));
                    ticket.Add(new Paragraph($"FECHA Y HORA: {DateTime.Now:dd/MM/yyyy HH:mm tt}", font));
                    ticket.Add(new Paragraph(dnioruc, font));
                    ticket.Add(new Paragraph(cliente, font));
                    ticket.Add(new Paragraph("VENDEDOR: ADMIN", font));
                    ticket.Add(new Paragraph(condicionpago, font));
                    ticket.Add(new Paragraph("\n"));

                    // Tabla para los productos
                    PdfPTable table = new PdfPTable(4);
                    table.WidthPercentage = 100;
                    table.SetWidths(new float[] { 1.5f, 0.5f, 0.5f, 0.5f });

                    //ENCABEZADO
                    PdfPCell headerCell = new PdfPCell(new Phrase("Descripcion", boldFont));
                    headerCell.BorderWidthTop = 0.5f; 
                    headerCell.BorderWidthBottom = 0.5f;
                    headerCell.BorderWidthLeft = 0f;
                    headerCell.BorderWidthRight = 0f;
                    headerCell.BorderColor = BaseColor.BLACK;
                    table.AddCell(headerCell);

                    headerCell = new PdfPCell(new Phrase("Unit.", boldFont));
                    headerCell.BorderWidthTop = 0.5f;
                    headerCell.BorderWidthBottom = 0.5f;
                    headerCell.BorderWidthLeft = 0f;
                    headerCell.BorderWidthRight = 0f;
                    headerCell.BorderColor = BaseColor.BLACK;
                    table.AddCell(headerCell);


                    headerCell = new PdfPCell(new Phrase("Cant.", boldFont));
                    headerCell.BorderWidthTop = 0.5f; 
                    headerCell.BorderWidthBottom = 0.5f; 
                    headerCell.BorderWidthLeft = 0f;
                    headerCell.BorderWidthRight = 0f;
                    headerCell.BorderColor = BaseColor.BLACK;
                    table.AddCell(headerCell);

                    headerCell = new PdfPCell(new Phrase("Subtotal", boldFont));
                    headerCell.BorderWidthTop = 0.5f; 
                    headerCell.BorderWidthBottom = 0.5f; 
                    headerCell.BorderWidthLeft = 0f;
                    headerCell.BorderWidthRight = 0f;
                    headerCell.BorderColor = BaseColor.BLACK;
                    table.AddCell(headerCell);

                    // PRODUCTOS
                    List<BEDetalleVenta> list_detalle_venta = bEBoleta.det_venta_list;
                    foreach (BEDetalleVenta detalleVenta in list_detalle_venta)
                    {
                        string nombreproducto = detalleVenta.desc_nombre_producto;
                        string preciounit = "S/."+detalleVenta.cant_precio.ToString();
                        string cant =detalleVenta.cant_cantidad_producto.ToString();
                        string subtotal = "S/." + detalleVenta.cant_subtotal.ToString();


                        PdfPCell productCell = new PdfPCell(new Phrase(nombreproducto, font));
                        productCell.BorderWidthTop = 0.5f;
                        productCell.BorderWidthBottom = 0.5f;
                        productCell.BorderWidthLeft = 0f;
                        productCell.BorderWidthRight = 0f;
                        productCell.BorderColorTop = BaseColor.BLACK;
                        productCell.BorderColorBottom = BaseColor.BLACK;
                        productCell.BorderColorLeft = BaseColor.WHITE;
                        productCell.BorderColorRight = BaseColor.WHITE;
                        table.AddCell(productCell);

                        productCell = new PdfPCell(new Phrase(preciounit, font));
                        productCell.BorderWidthTop = 0.5f;
                        productCell.BorderWidthBottom = 0.5f;
                        productCell.BorderWidthLeft = 0f;
                        productCell.BorderWidthRight = 0f;
                        productCell.BorderColorTop = BaseColor.BLACK;
                        productCell.BorderColorBottom = BaseColor.BLACK;
                        productCell.BorderColorLeft = BaseColor.WHITE;
                        productCell.BorderColorRight = BaseColor.WHITE;
                        table.AddCell(productCell);
                        productCell = new PdfPCell(new Phrase(cant, font));
                        productCell.BorderWidthTop = 0.5f;
                        productCell.BorderWidthBottom = 0.5f;
                        productCell.BorderWidthLeft = 0f;
                        productCell.BorderWidthRight = 0f;
                        productCell.BorderColorTop = BaseColor.BLACK;
                        productCell.BorderColorBottom = BaseColor.BLACK;
                        productCell.BorderColorLeft = BaseColor.WHITE;
                        productCell.BorderColorRight = BaseColor.WHITE;
                        table.AddCell(productCell);

                        productCell = new PdfPCell(new Phrase(subtotal, font));
                        productCell.BorderWidthTop = 0.5f;
                        productCell.BorderWidthBottom = 0.5f;
                        productCell.BorderWidthLeft = 0f;
                        productCell.BorderWidthRight = 0f;
                        productCell.BorderColorTop = BaseColor.BLACK;
                        productCell.BorderColorBottom = BaseColor.BLACK;
                        productCell.BorderColorLeft = BaseColor.WHITE;
                        productCell.BorderColorRight = BaseColor.WHITE;
                        table.AddCell(productCell);

                    }
                    

                    


                    ticket.Add(table);

                    string totalpagar = "TOTAL A PAGAR: S/. "+bEBoleta.cant_total_venta.ToString();
                    string pagado = "PAGADO: S/. "+ bEBoleta.cant_tpago_usuario.ToString();
                    string vuelto= "VUELTO: S/. "+bEBoleta.cant_tvuelto;
                    // Totales
                    ticket.Add(new Paragraph("\n"));
                    ticket.Add(new Paragraph(totalpagar, boldFont));
                    ticket.Add(new Paragraph(pagado, font));
                    ticket.Add(new Paragraph(vuelto, font));

                    // Pie del ticket
                    ticket.Add(new Paragraph("\n"));

                    ticket.Add(new Chunk(line));
                    ticket.Add(new Paragraph("Gracias por su preferencia.", font) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Paragraph("Esperamos su pr�xima visita.", font) { Alignment = Element.ALIGN_CENTER });
                    ticket.Add(new Chunk(line));
                    // Cerrar el documento
                    ticket.Close();
                }

                Console.WriteLine($"Ticket generado correctamente en: {rutaSalida}");
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Ocurri� un error al generar el ticket: {ex.Message}");
            }
        }


    }
}
