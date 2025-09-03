using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace LicoreriaSystem.Entity
{
    public class BECliente
    {
        public int idcliente { get; set; }
        public int idtipodoc { get; set; }
        public string desc_nombre_cliente { get; set; }
        public string desc_ap_paterno { get; set; }
        public string desc_ap_materno { get; set; }
        public string desc_razon_social { get; set; }
        public string desc_num_doc { get; set; }
        public string desc_direccion {  get; set; }
        public string desc_estado_pj_sunat {  get; set; }
        public string desc_dep_pj_sunat { get; set; }
        public string desc_dist_pj_sunat { get; set; }
        public string desc_prov_pj_sunat { get; set; }
        public string fecha_hora_registro { get; set; }
        public string usuario_registra { get; set; }
        public string fecha_hora_actualiza { get; set; }
        public string usuario_actualiza { get; set; }

    }
}