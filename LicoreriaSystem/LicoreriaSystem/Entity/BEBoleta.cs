using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace LicoreriaSystem.Entity
{
    public class BEBoleta
    {
        public int idventa { get; set; }
        public string desc_num_doc { get; set; }
        public string desc_nombre_cliente { get; set; }
        public string desc_razon_social { get; set; }
        public string desc_forma_pago { get; set; }
        public double cant_total_venta { get; set; }
        public double cant_tpago_usuario { get; set; }
        public double cant_tvuelto { get; set; }
        public List<BEDetalleVenta> det_venta_list { get; set; }

    }
}