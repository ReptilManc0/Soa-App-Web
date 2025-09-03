using LicoreriaSystem.Entity;
using LicoreriaSystem.Repository;
using Microsoft.Ajax.Utilities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Web.Mvc;

namespace LicoreriaSystem.Controllers
{
    public class ProductosController : Controller
    {
        private BEDataTable _beDataTable;
        private BEProducto _beProducto;
        private string _controller_producto = "Producto/";
        private RRequestAPIWEB _apiWeb;

        public ProductosController()

        {
            _beDataTable = new BEDataTable();
            _beProducto = new BEProducto();
            _apiWeb = new RRequestAPIWEB();

        }


        // GET:

        public ActionResult Productos()
        {
            return PartialView();
        }
        [HttpPost]
        public async Task<ActionResult> RegistrarProducto(BEProducto beProducto)
        {
            var data = new Dictionary<string, object>
            {
                {"desc_nombre_producto", beProducto.desc_nombre_producto},
                {"desc_cod_producto", beProducto.desc_cod_producto.IsNullOrWhiteSpace() ? "":beProducto.desc_cod_producto},
                {"desc_cod_barra", beProducto.desc_cod_barra},
                {"cant_stock", beProducto.cant_stock},
                {"desc_unidad_medida", beProducto.desc_unidad_medida},
                {"flg_promocion", beProducto.flg_promocion == 0 ? "0":"1"},
                {"cant_precio", beProducto.cant_precio},
                {"usuario_registra", "3"},
            };
            var respuesta = await _apiWeb.PeticionPost(_controller_producto + "RegistrarProducto", data);
            return Json(respuesta, JsonRequestBehavior.AllowGet);
        }

        [HttpPost]
        public async Task<object> ListarProducto(string busqueda)
      {
            try {
                _beDataTable.NroPeticion = Convert.ToInt32(Request.Form.GetValues("draw").FirstOrDefault() ?? "0");
                _beDataTable.CantidadRegistros = Convert.ToInt32(Request.Form.GetValues("length").FirstOrDefault() ?? "0");
                _beDataTable.CantidadOmitir = Convert.ToInt32(Request.Form.GetValues("start").FirstOrDefault() ?? "0");
            }
            catch (Exception ) 
            {
                _beDataTable.NroPeticion = 0;
                _beDataTable.CantidadRegistros = 10 ;
                _beDataTable.CantidadOmitir = 0;
            }
            


            var data = new Dictionary<string, object>
            {
                {"NroPeticion", _beDataTable.NroPeticion},
                {"CantidadRegistros", _beDataTable.CantidadRegistros},
                {"CantidadOmitir", _beDataTable.CantidadOmitir},
                {"busqueda", busqueda}
            };
            var respuesta = await _apiWeb.PeticionPost(_controller_producto + "ListarProducto", data);
            return respuesta;
        }

        [HttpPost]
        public async Task<ActionResult> ActualizarProducto(BEProducto beProducto)
        {
            var data = new Dictionary<string, object>
            {
                {"idproducto",beProducto.idproducto },
                {"desc_nombre_producto", beProducto.desc_nombre_producto},
                {"desc_cod_producto", beProducto.desc_cod_producto== null ? "":beProducto.desc_cod_producto},
                {"desc_cod_barra", beProducto.desc_cod_barra},
                {"cant_stock", beProducto.cant_stock},
                {"desc_unidad_medida", beProducto.desc_unidad_medida},
                {"flg_promocion", beProducto.flg_promocion == 0 ? "0":"1"},
                {"cant_precio", beProducto.cant_precio},
                {"usuario_actualiza", "3"},
            };
            var respuesta = await _apiWeb.PeticionPost(_controller_producto + "ActualizarProducto", data);
            return Json(respuesta, JsonRequestBehavior.AllowGet);
        }

        [HttpGet]
        public async Task<object> EliminarProducto(string IdProducto)
        {
            var respuesta = await _apiWeb.PeticionGet(_controller_producto + "EliminarProducto", IdProducto);
            return respuesta;
        }


    }
}