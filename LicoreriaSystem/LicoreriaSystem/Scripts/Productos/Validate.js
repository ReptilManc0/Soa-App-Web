
var form = document.getElementById('form_add_producto');
var validator = FormValidation.formValidation(
    form,
    {
        fields: {
            'txtnombre': {
                validators: {
                    notEmpty: {
                        message: 'El nombre del producto es obligatorio'
                    }
                }
            },
            'numstock': {
                validators: {
                    notEmpty: {
                        message: 'El stock es obligatorio'
                    }
                }
            },
        },
        plugins: {
            trigger: new FormValidation.plugins.Trigger(),
            bootstrap: new FormValidation.plugins.Bootstrap5({
                rowSelector: '.fv-row',
                eleInvalidClass: '',
                eleValidClass: ''
            })
        }
    }
);
console.log(validator)
var form_upd = document.getElementById('form_update_producto');
var validator_update = FormValidation.formValidation(
    form_upd,
    {
        fields: {
            'txtNombreUpd': {
                validators: {
                    notEmpty: {
                        message: 'El nombre del producto es obligatorio'
                    }
                }
            },
            'numStockUpd': {
                validators: {
                    notEmpty: {
                        message: 'El stock es obligatorio'
                    }
                }
            },
        },
        plugins: {
            trigger: new FormValidation.plugins.Trigger(),
            bootstrap: new FormValidation.plugins.Bootstrap5({
                rowSelector: '.fv-row',
                eleInvalidClass: '',
                eleValidClass: ''
            })
        }
    }
);
console.log(validator_update)

var submitButton = document.getElementById('btnGuardarProducto');
submitButton.addEventListener('click', function (e) {
    e.preventDefault();
    if (validator) {
        validator.validate().then(function (status) {
            if (status == 'Valid') {
                DisabledEnabledButton('on', true, 'insert');
                RegistrarProducto();
            }
        });
    }
});



//var form_upd = document.getElementById('form_update_producto');
//var validator_update = FormValidation.formValidation(
//    form_upd,
//    {
//        fields: {
//            'txtNombreUpd': {
//                validators: {
//                    notEmpty: {
//                        message: 'El nombre es obligatorio'
//                    }
//                }
//            },
//            'numStockUpd': {
//                validators: {
//                    notEmpty: {
//                        message: 'La stock es obligatorio'
//                    }
//                }
//            },
//            'radios2': {
//                validators: {
//                    notEmpty: {
//                        message: 'Debe seleccionar si el producto tiene promoción'
//                    }
//                }
//            },
//        },
//        plugins: {
//            trigger: new FormValidation.plugins.Trigger(),
//            bootstrap: new FormValidation.plugins.Bootstrap5({
//                rowSelector: '.fv-row',
//                eleInvalidClass: '',
//                eleValidClass: ''
//            })
//        }
//    }
//);
var submitButtonupdate = document.getElementById('btnUpdateProductos');

submitButtonupdate.addEventListener('click', function (e) {
    e.preventDefault();
    if (validator_update) {
        validator_update.validate().then(function (status) {
            if (status == 'Valid') {
                DisabledEnabledButton('on', true, 'update');
                ActualizarProducto();
            }
        });
    }
});

function DisabledEnabledButton(active, boolean, tipo) {
    if (tipo == 'insert') {
        submitButton.setAttribute('data-kt-indicator', active);
        submitButton.disabled = boolean;
    } else if (tipo == 'update') {
        submitButtonupdate.setAttribute('data-kt-indicator', active);
        submitButtonupdate.disabled = boolean;
    }
}