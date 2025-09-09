
var Idventa=null;




    var selectedCliente = null;

const $productTable = $('#product-table');
const $selectProducto = $('#selectProducto');

function EliminarVenta(idventa) {
    Swal.fire({
        title: 'Atenci&oacute;n',
        text: "Estás seguro de eliminar la venta seleccionada?",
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
                url: "/Ventas/EliminarVenta",
                data: "IdVenta=" + idventa,
                beforeSend: function () {
                    InitLoad("Eliminando Venta...");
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
            LoadVentasDT();
        }
    })

}
function ImprimirBoleta(idventa) {
            
            $.ajax({
                type: "GET",
                url: "/Ventas/ObtenerDatosBoleta",
                data: "IdVenta=" + idventa,

                success: function (response) {
                    TerminateLoad();
                    console.log(response)
                    const datos = JSON.parse(response).data[0];
                    console.log(datos);
                    const objeto = {
                        idventa: datos["idventa"],
                        desc_num_doc: datos["desc_num_doc"],
                        desc_nombre_cliente: datos["desc_nombre_cliente"],
                        desc_razon_social: datos["desc_razon_social"],
                        desc_forma_pago: datos["desc_forma_pago"],
                        cant_total_venta: datos["cant_total_venta"],

                        cant_tpago_usuario: datos["cant_tpago_usuario"],
                        cant_tvuelto: datos["cant_tvuelto"],

                        det_venta_list: datos["det_venta_list"]
                    };
                    $.ajax({
                        url: '/Boleta/GenerarBoleta',
                        type: "POST",
                        contentType: 'application/json',
                        xhrFields: {
                            responseType: 'blob'
                        },
                        data: JSON.stringify(objeto),
                        success: function (data) {
                            const blob = new Blob([data], { type: 'application/pdf' });
                            const link = document.createElement('a');
                            link.href = window.URL.createObjectURL(blob);
                            link.download = "Boleta"; document.body.appendChild(link);
                            link.click(); document.body.removeChild(link);
                        }
                    });
                    
                }, error: function (xhr, ajaxOptions, thrownError) {
                    TerminateLoad();
                }
            });



    
            
     
        
    

}

var listardetalle;

function ListarDetallesVenta(idventa) {

    Idventa = idventa;

    $.ajax({
        type: "GET",
        url: "/Ventas/ListarDetallesVenta",
        data: "IdVenta=" + idventa,

        success: function (response) {
            TerminateLoad();
            console.log(JSON.parse(response))
            listardetalle = JSON.parse(response).data[0];
            console.log(listardetalle)
            LlenarCamposModal(listardetalle);


           







        }, error: function (xhr, ajaxOptions, thrownError) {
            TerminateLoad();
        }
    });

   

}
function obtenerIdsProductos() {
    return $productTable.find('.product-id').map(function () {
        return $(this).val();
    }).get();
}

function LlenarCamposModal(listardetalle) {




    const pagoEfectivo = document.getElementById('pago-efectivo');
    const pagoYape = document.getElementById('pago-yape');
    const detalleEfectivo = document.getElementById('detalle-efectivo');
    const detalleYape = document.getElementById('detalle-yape');

    pagoEfectivo.addEventListener('change', function () {
        if (pagoEfectivo.checked) {

            detalleEfectivo.style.display = 'block';
            detalleYape.style.display = 'none';
        }
    });

    pagoYape.addEventListener('change', function () {
        if (pagoYape.checked) {

            detalleEfectivo.style.display = 'none';
            detalleYape.style.display = 'block';
        }
    });









    $('input[name="comprobante"][value="' + listardetalle.idtipodoc + '"]').prop('checked', true);


    const boletaSection = document.getElementById('boleta-section');
    const facturaSection = document.getElementById('factura-section');

    if ($('input[name="comprobante"]:checked').val() === "3") {
        boletaSection.style.display = 'block';
        facturaSection.style.display = 'none';


        //$('#selectCliente').select2({
        //    placeholder: 'Seleccione un cliente',
        //    allowClear: true,
        //    minimumInputLength: 2,
        //    ajax: {
        //        type: "POST",
        //        url: '/Clientes/ListarClienteBoleta',
        //        dataType: 'json',
        //        delay: 250,
              
        //        processResults: function (data) {
        //            console.log(data);
        //            return {
        //                results: data.data.map(item => ({
        //                    id: item.idcliente,
        //                    text: item.desc_nombre_completo,
        //                    documento: item.desc_num_doc,
        //                    idtipodoc: item.idtipodoc
        //                }))
        //            };
        //        },

        //    },
           
        //    templateSelection: function (option) {
        //        return option.text || option.id;
        //    },
        //    width: '100%'

        //});



        if (listardetalle.idcliente) {
            let clienteOption = new Option(listardetalle.desc_nombre_cliente, listardetalle.idcliente, true, true);
            $('#selectCliente').append(clienteOption).trigger('change'); // Añadir y seleccionar el cliente
        }

        function calcularVuelto() {
            const totalPagoEfectivo = parseFloat($('#txtPagoEfectivo').val()) || 0;
            const total = parseFloat($('#txtTotal').val()) || 0;
            const vuelto = totalPagoEfectivo - total;
            $('#txtVuelto').val(vuelto >= 0 ? vuelto.toFixed(2) : "0.00");
        }
        $('#txtPagoEfectivo').on('input', calcularVuelto);













        



    } else if ($('input[name="comprobante"]:checked').val() === "4") {
        boletaSection.style.display = 'none';
        facturaSection.style.display = 'block';

        $('#txtNumRUC').val(listardetalle.desc_num_doc);
        $('#txtRazonSocial').val(listardetalle.desc_razon_social);
        $('#txtEstado').val(listardetalle.desc_estado_pj_sunat);
        $('#txtCondicion').val(listardetalle.desc_condicion_pj_sunat);
        $('#txtDireccion').val(listardetalle.desc_direccion);
        $('#txtDepartamento').val(listardetalle.desc_dep_pj_sunat);
        $('#txtDistrito').val(listardetalle.desc_dist_pj_sunat);
        $('#txtProvincia').val(listardetalle.desc_prov_pj_sunat); 
        $('#txtIDDocFactura').val(listardetalle.idcliente);
    }
    

    // Llenar productos en la tabla
    $('#product-table').empty(); // Limpia la tabla antes de llenarla
    listardetalle.det_venta_list.forEach(function (producto) {
        $('#product-table').append(`
            <tr>
         

            <td><input type="button" class="form-control btn btn-danger form-control-sm borrarProducto" value="x"></td>
            <td><input type="number" id="txtCantidad${producto.idproducto}" class="form-control form-control-sm cantidad" value="${producto.cant_cantidad_producto}" min="1"></td>
            <td><input type="text" id="txtUnidadMedida${producto.idproducto}" class="form-control form-control-sm" value="${producto.desc_unidad_medida}" disabled></td>
            <td><input type="text" id="txtCodigoProducto${producto.idproducto}" class="form-control form-control-sm" value="${producto.desc_cod_producto}" disabled></td>
            <td><input type="text" id="txtNombreProducto${producto.idproducto}" class="form-control form-control-sm" value="${producto.desc_nombre_producto}" disabled></td>
            <td><input type="number" id="txtPrecio${producto.idproducto}" class="form-control form-control-sm precio" value="${producto.cant_precio}" min="0.1" step="any"></td>
            <td><input type="text" id="txtTotal${producto.idproducto}" class="form-control form-control-sm total" value="${producto.cant_subtotal.toFixed(2)}" disabled></td>
            <input type="hidden" id="txtIDProducto${producto.idproducto}"  class="product-id" value="${producto.idproducto}">
            <input type="hidden" id="txtIDDetalle${producto.idproducto}"  class="detalle-id" value="${producto.iddetalleventa}">

            </tr>
        `);
        
    });
    
    



    // Llenar resumen

    function actualizarTotales() {
        let totalGravado = 0;
        $productTable.find('.total').each(function () {
            totalGravado += parseFloat($(this).val()) || 0;
        });
        const igv = 0;
        const total = totalGravado;
        $('#txtTotalGravado').val(totalGravado.toFixed(2));
        $('#txtIGV').val(igv.toFixed(2));
        $('#txtTotal').val(total.toFixed(2));
        
    }

    $('#txtTotal').val(listardetalle.cant_total_venta);
    actualizarTotales();
    
    // Mostrar la forma de pago
    if (listardetalle.idformapago === 1) {
        $('#pago-efectivo').prop('checked', true);
        $('#detalle-efectivo').show();
        $('#detalle-yape').hide();
        $('#txtPagoEfectivo').val(listardetalle.cant_tpago_usuario);
        $('#txtVuelto').val(listardetalle.vuelto);
        calcularVuelto();
    } else if (listardetalle.idformapago === 2) {
        $('#pago-yape').prop('checked', true);
        $('#detalle-efectivo').hide();
        $('#detalle-yape').show();
        $('#txtPagoYape').val(listardetalle.cant_tpago_usuario);
        $('#txtCodigoYape').val(listardetalle.desc_cod_pago_yape);
    }










    // El id del cliente que deseas seleccionar
    $('#selectCliente').val(listardetalle.idcliente).trigger('change');



    $('#selectCliente').on('select2:select', function (e) {
        selectedCliente = e.params.data;
        console.log(selectedCliente);

    });

    function isProductDuplicated(productId) {
        return obtenerIdsProductos().includes(productId.toString());
    }


    $selectProducto.select2({
        placeholder: 'Seleccione un Producto',
        allowClear: true,
        minimumInputLength: 2,
        ajax: {
            type: "POST",
            url: '/Productos/ListarProducto',
            dataType: 'json',
            delay: 250,
            data: params => ({ "busqueda": params.term }),
            processResults: data => ({
                results: data.data.map(item => ({
                    id: item.idproducto,
                    text: item.desc_nombre_producto,
                    cant_stock: item.cant_stock,
                    desc_unidad_medida: item.desc_unidad_medida,
                    desc_cod_producto: item.desc_cod_producto,
                    desc_nombre_producto: item.desc_nombre_producto,
                    cant_precio: item.cant_precio
                }))
            }),
        },
        templateResult: option => !option.id ? option.text : $(
            `<div>
            <strong>${option.text}</strong> 
            <span class="text-muted">S/ ${option.cant_precio || '0.00'}</span>
        </div>`
        ),
        templateSelection: option => option.text || option.id,
        width: '100%'
    });

    $selectProducto.on('select2:select', e => {
        const selectedData = e.params.data;
        const datos = {
            idproducto: selectedData.id,
            cant_cantidad_producto: 1,
        };

        $.ajax({
            url: "/Ventas/VerificarStock",
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(datos),
            success: response => {
                const jparse = JSON.parse(response);
                if (jparse.estado < 1) {
                    MensajePersonalizado(jparse.resultado, 'error', 'btn btn-danger');
                    return;
                }
                if (isProductDuplicated(selectedData.id)) {
                    MensajePersonalizado('El producto ya esta agregado a la lista', 'error', 'btn btn-danger');
                    return;
                }
                toastr.success(jparse.resultado);
                idventa = jparse.estado;
                const cantidad = 1;
                const precio = selectedData.cant_precio || 0;
                const total = cantidad * precio;
                const nuevaFila = `
                <tr>
                    <td><input type="button" class="form-control btn btn-danger form-control-sm borrarProducto" value="x"></td>
                    <td><input type="number" id="txtCantidad${selectedData.id}" class="form-control form-control-sm cantidad" value="${cantidad}" min="1"></td>
                    <td><input type="text" id="txtUnidadMedida${selectedData.id}" class="form-control form-control-sm" value="${selectedData.desc_unidad_medida}" disabled></td>
                    <td><input type="text" id="txtCodigoProducto${selectedData.id}" class="form-control form-control-sm" value="${selectedData.desc_cod_producto}" disabled></td>
                    <td><input type="text" id="txtNombreProducto${selectedData.id}" class="form-control form-control-sm" value="${selectedData.desc_nombre_producto}" disabled></td>
                    <td><input type="number" step="0.1" id="txtPrecio${selectedData.id}" class="form-control form-control-sm precio" value="${precio}" min="0.1" step="any"></td>
                    <td><input type="text" id="txtTotal${selectedData.id}" class="form-control form-control-sm total" value="${total.toFixed(2)}" disabled></td>
                    <input type="hidden" id="txtIDProducto${selectedData.id}"  class="product-id" value="${selectedData.id}">
                </tr>
            `;
                $productTable.append(nuevaFila);
                actualizarTotales();
                calcularVuelto();
            },
            error: (xhr, status, error) => {
                console.error('Error al generar la venta:', error);
                MensajePersonalizado('Error al generar la venta.', 'error', 'btn btn-danger');
            }
        });
    });






















}




















function ActualizarVenta(datosVenta) {

    $.ajax({
        url: "/Ventas/ActualizarVenta",
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(datosVenta),
        success: function (response) {
            var jparse = JSON.parse(response);
            console.log('Venta generada con éxito:', response);
            if (jparse.estado < 1) {
                MensajePersonalizado(jparse.resultado, 'error', 'btn btn-danger');
                return false;
            } else {
                toastr.success(jparse.resultado);
                idventa = jparse.estado;

            }

        },
        error: function (xhr, status, error) {
            console.error('Error al generar la venta:', error);
            MensajePersonalizado('Error al generar la venta.', 'error', 'btn btn-danger');
        }

       


    });

   


}
$('#btnActualizarVenta').on('click', function (e) {
    e.preventDefault();
    const rows = document.querySelectorAll('#product-table tr');
    const totalItems = $('#product-table tr').length;
    const productos = [];
    const idsProductos = obtenerIdsProductos();
    console.log(idsProductos);
    
    idsProductos.forEach((idProducto, index) => {

        console.log(idProducto);
        const cantidad = parseFloat(document.getElementById(`txtCantidad${idProducto}`).value.trim());
        const precio = parseFloat(document.getElementById(`txtPrecio${idProducto}`).value.trim());
        const total = parseFloat(document.getElementById(`txtTotal${idProducto}`).value.trim());
        const descripcion = document.getElementById(`txtNombreProducto${idProducto}`).value.trim();
        var idsdetalleventa = "";
        try {
             idsdetalleventa = document.getElementById(`txtIDDetalle${idProducto}`).value.trim();

        } catch {


             idsdetalleventa ="";
        }
        
        

        const producto = {
            idproducto: idProducto,
            desc_nombre_producto: descripcion,

            cant_cantidad_producto: cantidad,
            cant_precio: precio,
            cant_subtotal: total,
            iddetalleventa: idsdetalleventa
        };

        productos.push(producto);
    });


    if (totalItems === 0) {
        MensajePersonalizado(
            'Debe agregar al menos un producto antes de Actualizar la venta.',
            'error',
            'btn btn-danger'
        );
        return;
    }

    const comprobanteSeleccionado = $('input[name="comprobante"]:checked').val();
    const tipodoc = parseInt($('input[name="comprobante"]:checked').val());
    const formaPagoSeleccionada = $('input[name="forma_pago"]:checked').val();
    console.log
    const totalVenta = parseFloat($("#txtTotal").val()) || 0;
    const pagoUsuario = formaPagoSeleccionada === '1'
        ? parseFloat($("#txtPagoEfectivo").val())
        : parseFloat($("#txtPagoYape").val()) || 0;


    if (!formaPagoSeleccionada) {
        MensajePersonalizado(
            'Por favor seleccione una forma de pago antes de Actualizar la venta.',
            'error',
            'btn btn-danger'
        );

        return;
    }


    if (pagoUsuario < totalVenta) {
        MensajePersonalizado(
            'El monto pagado debe ser igual o mayor al total de la venta.',
            'error',
            'btn btn-danger'
        );
        return;
    }

    if (comprobanteSeleccionado === '3') {

        const clienteSeleccionado = $('#selectCliente').val();
        if (!clienteSeleccionado) {
            MensajePersonalizado('Por favor, seleccione un cliente antes de Actualizar la venta.', 'error', 'btn btn-danger');
            return;
        }



        var nom_cli = selectedCliente== undefined||selectedCliente.text === undefined || selectedCliente.text === null || selectedCliente.text === "" ? listardetalle.desc_nombre_cliente : selectedCliente.text;
        var id_cli = selectedCliente == undefined ||selectedCliente.id === undefined || selectedCliente.id === null || selectedCliente.id === "" ? listardetalle.idcliente : selectedCliente.id;
        var doc_cli = selectedCliente == undefined ||selectedCliente.documento === undefined || selectedCliente.documento === null || selectedCliente.documento === "" ? listardetalle.desc_num_doc : selectedCliente.documento;
        

        const datosVenta = {
            idventa: Idventa,
            idcliente: id_cli,
            idtipodoc_cliente: 1, 
            idtipodoc: tipodoc,
            desc_nombre_cliente: nom_cli,
            idformapago: formaPagoSeleccionada,
            cant_total_gravado: $("#txtTotalGravado").val(),
            cant_igv: $("#txtIGV").val(),
            cant_total_venta: totalVenta,
            cant_tpago_usuario: formaPagoSeleccionada === '1' ? $("#txtPagoEfectivo").val() : $("#txtPagoYape").val(),
            cant_tvuelto: $("#txtVuelto").val(),
            desc_cod_pago_yape: formaPagoSeleccionada === '2' ? $("#txtCodigoYape").val() : "",
            desc_num_doc: doc_cli,
            det_venta_list: productos
        };




        ActualizarVenta(datosVenta);

        ResetDataTable();
        LoadVentasDT();
     



    } else if (comprobanteSeleccionado === '4') {

        const ruc = $('#txtNumRUC').val();
        if (!ruc || ruc.trim() === "") {
            MensajePersonalizado('Por favor, ingrese el número de RUC antes de Actualizar la venta.', 'error', 'btn btn-danger');
            return;
        }


        const datosVenta = {
            idventa: Idventa,
            idcliente: $("#txtIDDocFactura").val(),
            idtipodoc: tipodoc,
            idtipodoc_cliente:2, 
            desc_nombre_cliente: null,
            idformapago: formaPagoSeleccionada,
            cant_total_gravado: $("#txtTotalGravado").val(),
            cant_igv: $("#txtIGV").val(),
            cant_total_venta: $("#txtTotal").val(),
            cant_tpago_usuario: formaPagoSeleccionada === '1' ? $("#txtPagoEfectivo").val() : $("#txtPagoYape").val(),
            cant_tvuelto: $("#txtVuelto").val(),
            desc_cod_pago_yape: formaPagoSeleccionada === '2' ? $("#txtCodigoYape").val() : "",
            desc_razon_social: $("#txtRazonSocial").val(),
            desc_num_doc: $("#txtNumRUC").val(),
            desc_direccion: $("#txtDireccion").val(),
            desc_estado_pj_sunat: $("#txtEstado").val(),
            desc_condicion_pj_sunat: $("#txtCondicion").val(),
            desc_dep_pj_sunat: $("#txtDepartamento").val(),
            desc_dist_pj_sunat: $("#txtDistrito").val(),
            desc_prov_pj_sunat: $("#txtProvincia").val(),
            det_venta_list: productos
        };


        ActualizarVenta(datosVenta);

 



    } else {
        MensajePersonalizado('Por favor seleccione un comprobante antes de generar la venta.', 'error', 'btn btn-danger');
    }


    });
