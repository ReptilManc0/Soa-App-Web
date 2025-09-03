using System;

namespace LicoreriaSystem.Entity
{
    public class BEProducto
    {
        public int? idproducto { get; set; }
        public string desc_nombre_producto { get; set; }
        public string desc_cod_producto { get; set; }
        public string desc_cod_barra { get; set; }
        public string desc_unidad_medida { get; set; }
        public int cant_stock { get; set; }
        public int flg_promocion { get; set; }
        public double cant_precio { get; set; }
        public string flg_promocion_texto { get; set; }
        public string fecha_hora_registro { get; set; }
        public string usuario_registra { get; set; }
        public string fecha_hora_actualiza { get; set; }
        public string usuario_actualiza { get; set; }
    }
}
