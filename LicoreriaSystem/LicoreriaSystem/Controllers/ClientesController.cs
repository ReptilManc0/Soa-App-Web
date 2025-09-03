
using LicoreriaSystem.Repository;
using LicoreriaSystem.Entity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Threading.Tasks;
using Newtonsoft.Json.Linq;
using Newtonsoft.Json;

namespace LicoreriaSystem.Controllers
{
    public class ClientesController : Controller
    {
        // GET: Cliente
        private BEDataTable _beDataTable;
        private BECliente _beCliente;
        private string _controller_cliente = "Cliente/";
        private RRequestAPIWEB _apiWeb;
        private string _controller_api_sunat = "apiruc2.php";
        private RApiSunat _apisunat;
        private RApiReniec _apireniec;
        public ClientesController()

        {
            _beDataTable = new BEDataTable();
            _beCliente = new BECliente();
            _apiWeb = new RRequestAPIWEB();
            _apisunat = new RApiSunat();
            _apireniec = new RApiReniec();
        }

        public ActionResult Index()
        {
            return View();
        }
        [HttpPost]
        public async Task<object> ListarClienteBoleta(string busqueda)
        {

            _beDataTable.CantidadRegistros = 10;
            _beDataTable.CantidadOmitir = 0;

            var data = new Dictionary<string, object>
            {

                {"CantidadRegistros", _beDataTable.CantidadRegistros},
                {"CantidadOmitir", _beDataTable.CantidadOmitir},
                {"busqueda", busqueda}
            };
            var respuesta = await _apiWeb.PeticionPost(_controller_cliente + "ListarClienteBoleta", data);
            return respuesta;
        }
        [HttpPost]
        public async Task<object> ListarClienteFactura(string ruc)
        {
            string metodo = "ruc?numero=" + ruc;
            var respuesta = await _apisunat.PeticionGetSD(metodo);
            return respuesta;
        }
        [HttpPost]
        public async Task<object> ObtenerClienteID(string busqueda)
        {

            _beDataTable.CantidadRegistros = 10;
            _beDataTable.CantidadOmitir = 0;

            var data = new Dictionary<string, object>
            {

                {"CantidadRegistros", _beDataTable.CantidadRegistros},
                {"CantidadOmitir", _beDataTable.CantidadOmitir},
                {"busqueda", busqueda}
            };
            var respuesta = await _apiWeb.PeticionPost(_controller_cliente + "ListarClienteFactura", data);
            return respuesta;
        }

        [HttpPost]
        [Route("ObtenerIDporRUC")]

        public async Task<object>  ObtenerIDporRUC(string RUC)
        {

            var respuesta = await _apiWeb.PeticionGet(_controller_cliente + "ObtenerIDporRUC", RUC);
            return respuesta;
        }
        [HttpPost]
        public async Task<object> ListarClienteDNI(string dni)
        {
            var data = new Dictionary<string, object>
            {
                { "desc_num_doc",dni},
            };

            var respuesta1 = await _apiWeb.PeticionPost(_controller_cliente + "ObtenerClienteDNI", data);
            string json = (string) respuesta1;
            if (
                string.IsNullOrWhiteSpace(json)     
                 || json.Trim() == "{}"                 
                 || json.Trim() == "[]"
                )           
            {
                string metodo = "dni?numero=" + dni;
                var respuesta = await _apireniec.PeticionGetSD(metodo);
                string jsonstring= (string) respuesta;
                JObject j = JObject.Parse(jsonstring);



                BECliente c = new BECliente
                {
                    desc_nombre_cliente = (string)j["nombres"] ?? "",
                    desc_ap_paterno = (string)j["apellidoPaterno"] ?? "",
                    desc_ap_materno = (string)j["apellidoMaterno"] ?? ""

                };

                string rptafinal = JsonConvert.SerializeObject(c);


                return rptafinal;
            }
            else { 
            return respuesta1;
            }


            
        }



    }
}
