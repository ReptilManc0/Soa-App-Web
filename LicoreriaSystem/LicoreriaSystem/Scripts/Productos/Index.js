var idseliminados = [];
var countrow = 1;
var countrowupd = 1;
function EliminarProducto(idproducto)
{
    Swal.fire({
        title: 'Atenci&oacute;n',
        text: "Estás seguro de eliminar el producto seleccionado?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {
            $.ajax({
                type: "GET",
                url: "/Productos/EliminarProducto",
                data:"IdProducto="+idproducto,
                beforeSend: function () {
                    InitLoad("Eliminando producto...");
                },
                success: function (response) {
                    TerminateLoad();
                    var jparse = JSON.parse(response);
                    console.log(jparse);
                    if (jparse.estado < 1) {
                        MensajePersonalizado(jparse.resultado, 'error', 'btn btn-danger');
                        return false;
                    }
                    toastr.success(jparse.resultado);
                }, error: function (xhr, ajaxOptions, thrownError) {
                    TerminateLoad();
                }
            });
            //funciones dentro de index
            ResetDataTable(); 
            LoadProductoDT();
        }
    })

}
function EditarProducto(full) {
    var flg_promocion;
    //crear sp para que esto sea más elegante
    $("#idProductoHidden").val(full["idproducto"])
    $("#txtNombreUpd").val(full["desc_nombre_producto"])
    $("#codProdUpd").val(full["desc_cod_producto"])
    $("#codBarraUpd").val(full["desc_cod_barra"])
    $("#numStockUpd").val(full["cant_stock"])
    $('input[name="radiosupdum"][value="' + full["desc_unidad_medida"] + '"]').prop('checked', true);
    if (full["flg_promocion_texto"] == "En promoción") {
        flg_promocion = 1;
    } else {
        flg_promocion = 0;
    }

    $('input[name="radiosupdprom"][value="' + flg_promocion + '"]').prop('checked', true);
    $("#precioupd").val(full["cant_precio"])
    $("#updateModal").modal("show")
}
function ActualizarProducto()
{
    var beProducto = new FormData();
    //a�adir los par�metros correspondientes a cada uno de ellos
    beProducto.append("idproducto", $("#idProductoHidden").val());
    beProducto.append("desc_nombre_producto", $("#txtNombreUpd").val());
    beProducto.append("desc_cod_producto", $("#codProdUpd").val());
    beProducto.append("desc_cod_barra", $("#codBarraUpd").val());
    beProducto.append("cant_stock", $("#numStockUpd").val());
    beProducto.append("desc_unidad_medida", $("input[name=radiosupdum]:checked").val());
    beProducto.append("flg_promocion", $("input[name=radiosupdprom]:checked").val());
    beProducto.append("cant_precio", $("#precioupd").val());

    $.ajax({
        type: "POST",
        url: "/Productos/ActualizarProducto",
        data: beProducto,
        mimeType: "multipart/form-data",
        dataType: 'json',
        contentType: false,
        cache: false,
        processData: false,
        beforeSend: function () {
            InitLoad("Actualizando Productos...");
        },
        success: function (response) {
            TerminateLoad();

            var jparse = JSON.parse(response);

            DisabledEnabledButton('off', false, 'update');

            if (jparse.estado < 1) {
                MensajePersonalizado(jparse.resultado, 'error', 'btn btn-danger');
                return false;

            }


            MensajePersonalizado(jparse.resultado, 'success', 'btn btn-success');
            $("#form_update_producto")[0].reset(); 
            $("#updateModal").modal("hide"); 
            ResetDataTable();
            LoadProductoDT();
        }, error: function (xhr, ajaxOptions, thrownError) {
            TerminateLoad();
            DisabledEnabledButton('off', false, 'update');
        }
    });
}
function RegistrarProducto() {
    var beProducto = new FormData();
    //a�adir los par�metros correspondientes a cada uno de ellos
    beProducto.append("desc_nombre_producto", $("#txtnombre").val());
    beProducto.append("desc_cod_producto", $("#codProd").val());
    beProducto.append("desc_cod_barra", $("#codBarra").val());
    beProducto.append("cant_stock", $("#numstock").val());
    beProducto.append("desc_unidad_medida", $("input[name=radiosaddum]:checked").val());
    beProducto.append("flg_promocion", $("input[name=radiosaddprom]:checked").val());
    beProducto.append("cant_precio", $("#precioadd").val());
    $.ajax({
        type: "POST",
        url: "/Productos/RegistrarProducto",
        data: beProducto,
        mimeType: "multipart/form-data",
        dataType: 'json',
        contentType: false,
        cache: false,
        processData: false,
        beforeSend: function () {
            InitLoad("Procesando Información...");
        },
        success: function (response) {
            TerminateLoad();
            var jparse = JSON.parse(response);

            DisabledEnabledButton('off', false, 'insert');

            if (jparse.estado < 1) {
                MensajePersonalizado(jparse.resultado, 'error', 'btn btn-danger');
                return false;
            }
            
            MensajePersonalizado(jparse.resultado, 'success', 'btn btn-success');
            //cambiar esto a los parametros correspondientes dentro de la vista
            $("#form_add_producto")[0].reset(); //aca va la forma o formulario de a�adir cliente
            $("#_modalProductoInsert").modal("hide"); //aca va el modal de a�adir cliente

            //funciones dentro de index
            ResetDataTable();
            LoadProductoDT();
        }, error: function (xhr, ajaxOptions, thrownError) {
            TerminateLoad();
            submitButton.removeAttribute('data-kt-indicator');
            submitButton.disabled = false;
            switch (xhr) {
                //cambiar a las validaciones cuando se logren hacer
                case 600: MensajePersonalizado("verificar por favor.", 'error', 'btn btn-danger'); break;
                case 601: MensajePersonalizado("error", 'error', 'btn btn-danger'); break;
            }
        }
    });
}  


$("#btnModalOpen").on("click", () => {
    $("#_modalProductoInsert").modal("show");
});


