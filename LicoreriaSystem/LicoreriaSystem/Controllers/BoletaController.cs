using System;
using System.IO;
using System.Web.Mvc;
using LicoreriaSystem;
using LicoreriaSystem.Entity;

namespace LicoreriaSystem.Controllers
{
    public class BoletaController : Controller
    {
        [HttpPost]
        public ActionResult GenerarBoleta(BEBoleta bEBoleta)
        {
            try
            {
                // Ruta para almacenar el archivo PDF
                string directorioBoletas = Server.MapPath("~/Content/Boletas"); // Ruta relativa al proyecto
                if (!Directory.Exists(directorioBoletas))
                {
                    Directory.CreateDirectory(directorioBoletas); // Crear carpeta si no existe
                }

                string rutaArchivo = Path.Combine(directorioBoletas, "BoletaGenerada.pdf");

                // Ruta del logo
                string rutaLogo = Server.MapPath("~/Content/dist/assets/media/avatars/Logo.png");
                if (!System.IO.File.Exists(rutaLogo))
                {
                    return Content("El archivo del logo no se encontró en la ruta especificada.");
                }

                // Generar el PDF
                GenerarBoleta generador = new GenerarBoleta();
                generador.CrearBoleta(rutaArchivo, rutaLogo,bEBoleta);

                // Leer el PDF y devolverlo al cliente
                byte[] fileBytes = System.IO.File.ReadAllBytes(rutaArchivo);
                return File(fileBytes, "application/pdf", "BoletaGenerada.pdf");
            }
            catch (Exception ex)
            {
                return Content($"Error al generar la boleta: {ex.Message}");
            }
        }
    }
}
