let selectedCliente = null;
let idventa = null;
let idcliente = null;

const $selectCliente = $('#selectCliente');
const $selectProducto = $('#selectProducto');
const $productTable = $('#product-table');

$selectCliente.select2({
    placeholder: 'Seleccione un cliente',
    allowClear: true,
    minimumInputLength: 2,
    ajax: {
        type: "POST",
        url: '/Clientes/ListarClienteBoleta',
        dataType: 'json',
        delay: 250,
        data: params => ({ "busqueda": params.term }),
        processResults: data => ({
            results: data.data.map(item => ({
                id: item.idcliente,
                text: item.desc_nombre_completo,
                documento: item.desc_num_doc,
                idtipodoc: item.idtipodoc
            }))
        }),
    },
    templateResult: option => !option.id ? option.text : $(`<div><strong>${option.text}</strong></div>`),
    templateSelection: option => option.text || option.id,
    width: '100%'
});

$selectCliente.on('select2:select', e => {
    selectedCliente = e.params.data;
    console.log(selectedCliente);
});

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

function isProductDuplicated(productId) {
    return obtenerIdsProductos().includes(productId.toString());
}

function obtenerIdsProductos() {
    return $productTable.find('.product-id').map(function () {
        return $(this).val();
    }).get();
}

$(document).on('click', '.borrarProducto', function () {
    $(this).closest('tr').remove();
    actualizarTotales();
    calcularVuelto();
});

$(document).on('input', '.cantidad, .precio', function () {
    const fila = $(this).closest('tr');
    const cantidad = parseFloat(fila.find('.cantidad').val()) || 0;
    const precio = parseFloat(fila.find('.precio').val()) || 0;
    const total = cantidad * precio;
    fila.find('.total').val(total.toFixed(2));
    actualizarTotales();
});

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
    console.log(obtenerIdsProductos());
}

// Radios comprobante
document.querySelectorAll('input[name="comprobante"]').forEach(radio => {
    radio.addEventListener('change', function () {
        const boletaSection = document.getElementById('boleta-section');
        const facturaSection = document.getElementById('factura-section');
        const tipoBoletaRadio = document.getElementById('tipo-boleta-radio');
        const dniSection = document.getElementById('dni-section');
        if (this.value === "3") {
            tipoBoletaRadio.style.display = 'block';
            facturaSection.style.display = 'none';
            boletaSection.style.display = 'none';
            dniSection.style.display = 'none';
            if (document.getElementById('por-lista')?.checked) {
                boletaSection.style.display = 'block';
            } else if (document.getElementById('por-dni')?.checked) {
                dniSection.style.display = 'block';
            }
        } else if (this.value === "4") {
            tipoBoletaRadio.style.display = 'none';
            boletaSection.style.display = 'none';
            dniSection.style.display = 'none';
            facturaSection.style.display = 'block';
        }
    });
});

// Radios "Por lista" / "Por DNI"
document.getElementById('por-lista').addEventListener('change', function () {
    const boletaSection = document.getElementById('boleta-section');
    const dniSection = document.getElementById('dni-section');
    if (this.checked) {
        boletaSection.style.display = 'block';
        dniSection.style.display = 'none';
    }
});
document.getElementById('por-dni').addEventListener('change', function () {
    const boletaSection = document.getElementById('boleta-section');
    const dniSection = document.getElementById('dni-section');
    if (this.checked) {
        boletaSection.style.display = 'none';
        dniSection.style.display = 'block';
    }
});

// Validar solo números en DNI
const inputDni = document.getElementById('inputDni');
inputDni.addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 8);
});

// Mostrar/Ocultar secciones según la selección de pago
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

// Buscar cliente por RUC
$(document).ready(function () {
    $(document).on('keydown', '#txtNumRUC', function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const ruc = $(this).val().trim();
            if (!/^\d{11}$/.test(ruc)) {
                MensajePersonalizado("Ingrese un número de RUC", 'error', 'btn btn-danger');
                return;
            }
            $.ajax({
                type: "POST",
                url: `/Clientes/ObtenerIDporRUC`,
                dataType: "json",
                data: { "ruc": $("#txtNumRUC").val() },
                success: response => {
                    $("#txtIDDocFactura").val(response);
                },
                error: () => {
                    MensajePersonalizado("Hubo un error al consultar el API. Por favor intente nuevamente.", 'error', 'btn btn-danger');
                }
            });
            $.ajax({
                type: "POST",
                url: `/Clientes/ListarClienteFactura`,
                dataType: "json",
                data: { "ruc": $("#txtNumRUC").val() },
                success: response => {
                    $('#txtRazonSocial').val(response.razonSocial);
                    $('#txtEstado').val(response.estado);
                    $('#txtCondicion').val(response.condicion);
                    $('#txtDireccion').val(response.direccion);
                    $('#txtDepartamento').val(response.dpto);
                    $('#txtDistrito').val(response.distrito);
                    $('#txtProvincia').val(response.provincia);
                },
                error: () => {
                    MensajePersonalizado("Hubo un error al consultar el API. Por favor intente nuevamente.", 'error', 'btn btn-danger');
                }
            });
        }
    });
});

function calcularVuelto() {
    const totalPagoEfectivo = parseFloat($('#txtPagoEfectivo').val()) || 0;
    const total = parseFloat($('#txtTotal').val()) || 0;
    const vuelto = totalPagoEfectivo - total;
    $('#txtVuelto').val(vuelto >= 0 ? vuelto.toFixed(2) : "0.00");
}
$('#txtPagoEfectivo').on('input', calcularVuelto);

// Generar venta
$('#btnGenerarVenta').on('click', function (e) {
    e.preventDefault();
    const totalItems = $('#product-table tr').length;
    const productos = [];
    const idsProductos = obtenerIdsProductos();

    idsProductos.forEach((idProducto, index) => {
        const cantidad = parseFloat(document.getElementById(`txtCantidad${idProducto}`).value.trim());
        const precio = parseFloat(document.getElementById(`txtPrecio${idProducto}`).value.trim());
        const total = parseFloat(document.getElementById(`txtTotal${idProducto}`).value.trim());
        const descripcion = document.getElementById(`txtNombreProducto${idProducto}`).value.trim();
        productos.push({
            idproducto: idProducto,
            desc_nombre_producto: descripcion,
            cant_cantidad_producto: cantidad,
            cant_precio: precio,
            cant_subtotal: total,
            orden_detalle: index + 1
        });
    });

    if (totalItems === 0) {
        MensajePersonalizado('Debe agregar al menos un producto antes de generar la venta.', 'error', 'btn btn-danger');
        return;
    }

    const comprobanteSeleccionado = $('input[name="comprobante"]:checked').val();
    const tipodoc = parseInt(comprobanteSeleccionado);
    const formaPagoSeleccionada = $('input[name="forma_pago"]:checked').val();
    const totalVenta = parseFloat($("#txtTotal").val()) || 0;
    const pagoUsuario = formaPagoSeleccionada === '1'
        ? parseFloat($("#txtPagoEfectivo").val())
        : parseFloat($("#txtPagoYape").val()) || 0;

    if (!formaPagoSeleccionada) {
        MensajePersonalizado('Por favor seleccione una forma de pago antes de generar la venta.', 'error', 'btn btn-danger');
        return;
    }
    if (pagoUsuario < totalVenta) {
        MensajePersonalizado('El monto pagado debe ser igual o mayor al total de la venta.', 'error', 'btn btn-danger');
        return;
    }

    if (comprobanteSeleccionado === '3') {
        if ($('#por-lista').is(':checked')) {
            // Por lista: validar cliente seleccionado en select2
            const clienteSeleccionado = $selectCliente.val();
            if (!clienteSeleccionado) {
                MensajePersonalizado('Por favor, seleccione un cliente antes de generar la venta.', 'error', 'btn btn-danger');
                return;
            }
            const datosVenta = {
                idcliente: selectedCliente.id,
                idtipodoc: tipodoc,
                desc_nombre_cliente: selectedCliente.text,
                idformapago: formaPagoSeleccionada,
                cant_total_gravado: $("#txtTotalGravado").val(),
                cant_igv: $("#txtIGV").val(),
                cant_total_venta: totalVenta,
                cant_tpago_usuario: formaPagoSeleccionada === '1' ? $("#txtPagoEfectivo").val() : $("#txtPagoYape").val(),
                cant_tvuelto: $("#txtVuelto").val(),
                desc_cod_pago_yape: formaPagoSeleccionada === '2' ? $("#txtCodigoYape").val() : "",
                desc_num_doc: selectedCliente.documento,
                det_venta_list: productos
            };
            registrarVenta(datosVenta, formaPagoSeleccionada, totalVenta, pagoUsuario);
        } else if ($('#por-dni').is(':checked')) {
            // Por DNI: validar datos de DNI
            const idClienteDni = $('#idCliente').val();
            const nombreDni = $('#nombreDni').val();
            const apellidoPaternoDni = $('#apellidoPaternoDni').val();
            const apellidoMaternoDni = $('#apellidoMaternoDni').val();
            const dni = $('#inputDni').val();

            if (!idClienteDni || !nombreDni) {
                MensajePersonalizado('Por favor, busque y seleccione un cliente por DNI antes de generar la venta.', 'error', 'btn btn-danger');
                return;
            }

            const datosVenta = {
                idcliente: idClienteDni,
                idtipodoc: tipodoc,
                desc_nombre_cliente: nombreDni,
                desc_ap_materno: apellidoMaternoDni,
                desc_ap_paterno: apellidoPaternoDni,
                idformapago: formaPagoSeleccionada,
                cant_total_gravado: $("#txtTotalGravado").val(),
                cant_igv: $("#txtIGV").val(),
                cant_total_venta: totalVenta,
                cant_tpago_usuario: formaPagoSeleccionada === '1' ? $("#txtPagoEfectivo").val() : $("#txtPagoYape").val(),
                cant_tvuelto: $("#txtVuelto").val(),
                desc_cod_pago_yape: formaPagoSeleccionada === '2' ? $("#txtCodigoYape").val() : "",
                desc_num_doc: dni,
                det_venta_list: productos
            };
            registrarVenta(datosVenta, formaPagoSeleccionada, totalVenta, pagoUsuario);
        } else {
            MensajePersonalizado('Por favor, seleccione cómo desea ingresar el cliente (Por lista o Por DNI).', 'error', 'btn btn-danger');
            return;
        }
    }
});

function registrarVenta(datosVenta, formaPagoSeleccionada, totalVenta, pagoUsuario) {
    $.ajax({
        url: "/Ventas/RegistrarVenta",
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(datosVenta),
        success: response => {
            const jparse = JSON.parse(response);
            if (jparse.estado < 1) {
                MensajePersonalizado(jparse.resultado, 'error', 'btn btn-danger');
                return;
            }
            toastr.success(jparse.resultado);
            idventa = jparse.estado;
            GenerarBoleta(
                formaPagoSeleccionada,
                datosVenta["det_venta_list"],
                pagoUsuario,
                totalVenta,
                datosVenta["cant_tvuelto"],
                datosVenta["desc_num_doc"],
                datosVenta["desc_nombre_cliente"],
                datosVenta["desc_razon_social"]
            );
            reiniciarFormulario();
        },
        error: (xhr, status, error) => {
            console.error('Error al generar la venta:', error);
            MensajePersonalizado('Error al generar la venta.', 'error', 'btn btn-danger');
        }
    });
}

function GenerarBoleta(formaPagoSeleccionada, productos, pagoUsuario, totalVenta, vuelto, doc, nombre, razonsocial) {
    const objeto = {
        idventa: idventa,
        desc_num_doc: doc,
        desc_nombre_cliente: nombre,
        desc_razon_social: razonsocial,
        desc_forma_pago: formaPagoSeleccionada === '1' ? "EFECTIVO" : "YAPE",
        cant_total_venta: totalVenta,
        cant_tpago_usuario: pagoUsuario,
        cant_tvuelto: vuelto,
        det_venta_list: productos
    };
    $.ajax({
        url: '/Boleta/GenerarBoleta',
        type: 'POST',
        contentType: 'application/json',
        xhrFields: { responseType: 'blob' },
        data: JSON.stringify(objeto),
        success: response => {
            const blob = new Blob([response], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = "Boleta";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    });
}

function reiniciarFormulario() {
    $('form')[0].reset();
    $selectCliente.val(null).trigger('change');
    $selectProducto.val(null).trigger('change');
    $productTable.empty();
    $('#txtTotalGravado').val('0.00');
    $('#txtIGV').val('0.00');
    $('#txtTotal').val('0.00');
    $('#txtVuelto').val('0.00');
    $('#txtRazonSocial').val('');
    $('#txtEstado').val('');
    $('#txtCondicion').val('');
    $('#txtDireccion').val('');
    $('#txtDepartamento').val('');
    $('#txtDistrito').val('');
    $('#txtProvincia').val('');
    $('#txtNumRUC').val('');
    $('#txtIDDocFactura').val('');
    $('#boleta-section').hide();
    $('#factura-section').hide();
    $('#detalle-efectivo').hide();
    $('#detalle-yape').hide();
    console.log('Formulario reiniciado');
}

// Buscar cliente por DNI
pagoYape.addEventListener('change', function () {
    if (pagoYape.checked) {
        detalleEfectivo.style.display = 'none';
        detalleYape.style.display = 'block';
        $('#txtVuelto').val('0.00'); // Limpiar vuelto al seleccionar Yape
    }
});
$('#btnBuscarDni').on('click', function (e) {
    e.preventDefault();
    const numDNI = $('#inputDni').val().trim();
    if (!numDNI) return MensajePersonalizado('Ingrese DNI', 'error', 'btn btn-danger');
    $.ajax({
        url: '/Clientes/ListarClienteDNI',
        type: 'POST',
        data: { dni: numDNI },
        dataType: 'json',
        success: function (response) {
            try {
                $('#idCliente').val(response.idcliente);
                $('#nombreDni').val(response.desc_nombre_cliente);
                $('#apellidoPaternoDni').val(response.desc_ap_paterno);
                $('#apellidoMaternoDni').val(response.desc_ap_materno);
            } catch (err) {
                console.log(err);
            }
        },
        error: function (xhr, status, error) {
            console.log(error);
            MensajePersonalizado('Error al buscar cliente', 'error', 'btn btn-danger');
        }
    });
});