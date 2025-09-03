
using LicoreriaSystem.Entity;
using LicoreriaSystem.Repository;
using Microsoft.Ajax.Utilities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Web;
using System.Web.Mvc;
using System.Text;
using Newtonsoft.Json;
using System.Web.Helpers;


namespace LicoreriaSystem.Controllers
{
    public class VentasController : Controller
    {
        private BEDataTable _beDataTable;
        private BEVenta _beVenta;
        private string _controller_venta = "Venta/";
        private RRequestAPIWEB _apiWeb;
        public VentasController()

        {
            _beDataTable = new BEDataTable();
            _beVenta = new BEVenta();
            _apiWeb = new RRequestAPIWEB();

        }
        public ActionResult Ventas()
        {
            return PartialView();
        }
        [HttpPost]
        public async Task<ActionResult> RegistrarVenta(BEVenta beVenta)
        {
            int idventa = 0;
            List<BEDetalleVenta> list_detalle_venta = beVenta.det_venta_list;
            int validación=1;
            object respuestastock=null;
            foreach (BEDetalleVenta detalleVenta in list_detalle_venta)
            {

                var datadet = new Dictionary<string, object>
                {
                
                {"idproducto", detalleVenta.idproducto},
                { "cant_cantidad_producto", detalleVenta.cant_cantidad_producto},
                { "cant_precio", detalleVenta.cant_precio},
                { "cant_subtotal", detalleVenta.cant_subtotal},
                { "orden_detalle", detalleVenta.orden_detalle},
                { "usuario_registra", "3"},
                };
                respuestastock = await _apiWeb.PeticionPost(_controller_venta + "VerificarStock", datadet);
               
                if (JsonConvert.DeserializeObject<BEMensaje>((string)respuestastock).estado==0)
                {
                    validación = JsonConvert.DeserializeObject<BEMensaje>((string)respuestastock).estado;
                    break;
                }
               
            }

             
            if (validación==0)
            {
                return Json(respuestastock, JsonRequestBehavior.AllowGet);

            }
            else
            {
                var data = new Dictionary<string, object>
                {
                    //.IsNullOrWhiteSpace()? "":beVenta.idventa
                    {"idcliente", beVenta.idcliente},
                    {"idtipodoc", beVenta.idtipodoc},
                    { "idformapago", beVenta.idformapago},
                    { "cant_total_gravado", beVenta.cant_total_gravado},
                    { "cant_igv", beVenta.cant_igv},
                    { "cant_total_venta", beVenta.cant_total_venta},
                    { "cant_tpago_usuario", beVenta.cant_tpago_usuario},
                    { "cant_tvuelto", beVenta.cant_tvuelto},
                    { "desc_cod_pago_yape", beVenta.desc_cod_pago_yape},
                    { "usuario_registra", "3"},
                    {"desc_nombre_cliente", beVenta.desc_nombre_cliente},
                    {"desc_ap_materno", beVenta.desc_ap_materno},
                    { "desc_ap_paterno",beVenta.desc_ap_paterno},
                    { "desc_razon_social", beVenta.desc_razon_social},
                    { "desc_num_doc", beVenta.desc_num_doc},
                    { "desc_direccion", beVenta.desc_direccion},
                    { "desc_estado_pj_sunat", beVenta.desc_estado_pj_sunat},
                    { "desc_condicion_pj_sunat", beVenta.desc_condicion_pj_sunat},
                    { "desc_dep_pj_sunat", beVenta.desc_dep_pj_sunat},
                    { "desc_dist_pj_sunat", beVenta.desc_dist_pj_sunat},
                    { "desc_prov_pj_sunat", beVenta.desc_prov_pj_sunat},

                };

                    var respuesta = await _apiWeb.PeticionPost(_controller_venta + "RegistrarVenta", data);
                    idventa = JsonConvert.DeserializeObject<BEMensaje>((string)respuesta).estado;

                    foreach (BEDetalleVenta detalleVenta in list_detalle_venta)
                    {

                        var datadet = new Dictionary<string, object>
                    {
                    {"idventa", idventa},
                    {"idproducto", detalleVenta.idproducto},
                    { "cant_cantidad_producto", detalleVenta.cant_cantidad_producto},
                    { "cant_precio", detalleVenta.cant_precio},
                    { "cant_subtotal", detalleVenta.cant_subtotal},
                    { "orden_detalle", detalleVenta.orden_detalle},
                    { "usuario_registra", "3"},
                    };

                        var respuestaf = await _apiWeb.PeticionPost(_controller_venta + "RegistrarDetalleVenta", datadet);

                    }




                    return Json(respuesta, JsonRequestBehavior.AllowGet);
            }

        }



        [HttpGet]
        public async Task<object> EliminarVenta(string IdVenta)
        {
            var respuesta = await _apiWeb.PeticionGet(_controller_venta + "EliminarVenta", IdVenta);
            return respuesta;
        }

        [HttpGet]
        public async Task<object> ObtenerDatosBoleta(string IdVenta)
        {
            var respuesta = await _apiWeb.PeticionGet(_controller_venta + "ObtenerDatosBoleta", IdVenta);
            return respuesta;
        }

        [HttpGet]
        public async Task<object> ListarDetallesVenta(string IdVenta)
        {
            var respuesta = await _apiWeb.PeticionGet(_controller_venta + "ListarDetallesVenta", IdVenta);
            return respuesta;
             
        }


        [HttpPost]
        public async Task<ActionResult> VerificarStock(BEDetalleVenta beDetalleVenta)
        {
            var datadet = new Dictionary<string, object>
                {
                
                {"idproducto", beDetalleVenta.idproducto},
                { "cant_cantidad_producto", beDetalleVenta.cant_cantidad_producto},
                { "cant_precio", beDetalleVenta.cant_precio},
                { "cant_subtotal", beDetalleVenta.cant_subtotal},
                { "orden_detalle", beDetalleVenta.orden_detalle},
                { "usuario_registra", "3"},
                };
            var respuestastock = await _apiWeb.PeticionPost(_controller_venta + "VerificarStock", datadet);
            return Json(respuestastock, JsonRequestBehavior.AllowGet);
        }













            [HttpPost]
        public async Task<object> ListarVenta(string busqueda)
        {

            _beDataTable.NroPeticion = Convert.ToInt32(Request.Form.GetValues("draw").FirstOrDefault() ?? "0");
            _beDataTable.CantidadRegistros = Convert.ToInt32(Request.Form.GetValues("length").FirstOrDefault() ?? "0");
            _beDataTable.CantidadOmitir = Convert.ToInt32(Request.Form.GetValues("start").FirstOrDefault() ?? "0");

            var data = new Dictionary<string, object>
            {
                {"NroPeticion", _beDataTable.NroPeticion},
                {"CantidadRegistros", _beDataTable.CantidadRegistros},
                {"CantidadOmitir", _beDataTable.CantidadOmitir},
                {"busqueda", busqueda}
            };
            var respuesta = await _apiWeb.PeticionPost(_controller_venta + "ListarVenta", data);
            return respuesta;
        }


        [HttpPost]
        public async Task<ActionResult> ActualizarVenta(BEVenta beVenta)
        {

            int idventa = 0;
            List<BEDetalleVenta> list_detalle_venta = beVenta.det_venta_list;
            int validación = 1;
            object respuestastock = null;
            foreach (BEDetalleVenta detalleVenta in list_detalle_venta)
            {
                if (detalleVenta.iddetalleventa == 0)
                {
                    var datadet = new Dictionary<string, object>
                    {

                    {"idproducto", detalleVenta.idproducto},
                    { "cant_cantidad_producto", detalleVenta.cant_cantidad_producto},
                    { "cant_precio", detalleVenta.cant_precio},
                    { "cant_subtotal", detalleVenta.cant_subtotal},
                    { "orden_detalle", detalleVenta.orden_detalle},
                    { "usuario_registra", "3"},
                    };
                    respuestastock = await _apiWeb.PeticionPost(_controller_venta + "VerificarStock", datadet);

                    if (JsonConvert.DeserializeObject<BEMensaje>((string)respuestastock).estado == 0)
                    {
                        validación = JsonConvert.DeserializeObject<BEMensaje>((string)respuestastock).estado;
                        break;
                    }
                }
                else {
                    var datadet = new Dictionary<string, object>
                    {

                    {"iddetalleventa", detalleVenta.iddetalleventa},
                    { "idproducto", detalleVenta.idproducto},
                    { "cant_cantidad_producto", detalleVenta.cant_cantidad_producto},
                    { "cant_precio", detalleVenta.cant_precio},
                    { "cant_subtotal", detalleVenta.cant_subtotal},
                    { "orden_detalle", detalleVenta.orden_detalle},
                    { "usuario_registra", "3"},
                    };
                    respuestastock = await _apiWeb.PeticionPost(_controller_venta + "VerificarStockActualizar", datadet);

                    if (JsonConvert.DeserializeObject<BEMensaje>((string)respuestastock).estado == 0)
                    {
                        validación = JsonConvert.DeserializeObject<BEMensaje>((string)respuestastock).estado;
                        break;
                    }



                }
            }


            if (validación == 0)
            {
                return Json(respuestastock, JsonRequestBehavior.AllowGet);

            }

            else { 


            var data = new Dictionary<string, object>
            {
                {"idventa", beVenta.idventa},
                {"idcliente", beVenta.idcliente},
                {"idtipodoc", beVenta.idtipodoc},
                { "idformapago", beVenta.idformapago},
                { "cant_total_gravado", beVenta.cant_total_gravado},
                { "cant_igv", beVenta.cant_igv},
                { "cant_total_venta", beVenta.cant_total_venta},
                { "cant_tpago_usuario", beVenta.cant_tpago_usuario},
                { "cant_tvuelto", beVenta.cant_tvuelto},
                { "desc_cod_pago_yape", beVenta.desc_cod_pago_yape},
                { "usuario_registra", "3"},
                { "usuario_actualiza", "3"},
                { "desc_razon_social", beVenta.desc_razon_social},
                { "desc_num_doc", beVenta.desc_num_doc},
                { "desc_direccion", beVenta.desc_direccion},
                { "desc_estado_pj_sunat", beVenta.desc_estado_pj_sunat},
                { "desc_condicion_pj_sunat", beVenta.desc_condicion_pj_sunat},
                { "desc_dep_pj_sunat", beVenta.desc_dep_pj_sunat},
                { "desc_dist_pj_sunat", beVenta.desc_dist_pj_sunat},
                { "desc_prov_pj_sunat", beVenta.desc_prov_pj_sunat},
                { "det_venta_list",list_detalle_venta}

            };
            var respuesta = await _apiWeb.PeticionPost(_controller_venta + "ActualizarVenta", data);
            return Json(respuesta, JsonRequestBehavior.AllowGet);


        }

        }




        //public async Task<object> ListarTipoVenta(string busqueda)
        //{

        //    _beDataTable.CantidadRegistros = Convert.ToInt32(Request.Form.GetValues("length").FirstOrDefault() ?? "0");
        //    _beDataTable.CantidadOmitir = Convert.ToInt32(Request.Form.GetValues("start").FirstOrDefault() ?? "0");

        //    var data = new Dictionary<string, object>
        //    {

        //        {"CantidadRegistros", _beDataTable.CantidadRegistros},
        //        {"CantidadOmitir", _beDataTable.CantidadOmitir},
        //        {"busqueda", busqueda}
        //    };
        //    var respuesta = await _apiWeb.PeticionPost(_controller_venta + "ListarTiposVenta", data);
        //    return respuesta;
        //}
        //public async Task<object> ListarTipoPago(string busqueda)
        //{

        //    _beDataTable.CantidadRegistros = Convert.ToInt32(Request.Form.GetValues("length").FirstOrDefault() ?? "0");
        //    _beDataTable.CantidadOmitir = Convert.ToInt32(Request.Form.GetValues("start").FirstOrDefault() ?? "0");

        //    var data = new Dictionary<string, object>
        //    {

        //        {"CantidadRegistros", _beDataTable.CantidadRegistros},
        //        {"CantidadOmitir", _beDataTable.CantidadOmitir},
        //        {"busqueda", busqueda}
        //    };
        //    var respuesta = await _apiWeb.PeticionPost(_controller_venta + "ListarTipoPago", data);
        //    return respuesta;
        //}


        public ActionResult ReporteTabla()
        {
            return PartialView();
        }

    }
}