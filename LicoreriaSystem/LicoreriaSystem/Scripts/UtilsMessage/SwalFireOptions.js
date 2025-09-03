function MensajePersonalizado(cabecera, icono, boton) {
    Swal.fire({
        html: cabecera,
        icon: icono,
        buttonsStyling: false,
        confirmButtonText: "Aceptar",
        customClass: {
            confirmButton: boton
        }
    });
}

function SwalConfirm(titulo, cuerpo, funcion_parameter, data, esparametro) {
    Swal.fire({
        title: titulo,
        text: cuerpo,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            if (esparametro == 1) {
                funcion_parameter(data);
            } else {
                funcion_parameter();
            }
        }
    })
}