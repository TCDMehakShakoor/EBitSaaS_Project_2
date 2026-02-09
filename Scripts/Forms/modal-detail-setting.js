$(function () {
    $.ajaxSetup({ cache: false });
    $("a[data-modal]").on("click", function (e) {
        $('#myModalContent').load(this.href, function () {
            $('#myModal').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({
                /*backdrop: 'static',*/
                keyboard: true
            }, 'show');
            bindForm(this);
        });
        return false;
    });

    $("#myTable").on('click', '#DeleteButton', function () {
        $('#myModalContent-Delete').load(this.href, function () {
            $('#myModal-Delete').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({
                /*backdrop: 'static',*/
                keyboard: true
            }, 'show');
            bindFormD(this);
        });
        return false;
    });

    $("#TableR").on('click', '#SecondGridButton', function () {
        $('#myModalContent2').load(this.href, function () {
            $('#myModal2').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({

                keyboard: true
            }, 'show');
            bindFormGrid(this);
        });
        return false;
    });


    $("#TableR").on('click', '#SecondGridAButton', function () {
        $('#myModalContent').load(this.href, function () {
            $('#myModal').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({

                keyboard: true
            }, 'show');
            bindFormAGrid(this);
        });
        return false;
    });

    //$("#Table3").on('click', '#ThirdGridButton', function () {
    //    $('#myModalContent3').load(this.href, function () {
    //        $('#myModal3').on('shown.bs.modal', function () {
    //            $exampleModalClose = $(".modal-header button");
    //            document.activeElement.blur();
    //            $exampleModalClose.focus();
    //        }).modal({

    //            keyboard: true
    //        }, 'show');
    //        bindFormGridThird(this);
    //    });
    //    return false;
    //});

    //$("#Table3").on('click', '#ThirdGridAddButton', function () {
    //    $('#myModalContent').load(this.href, function () {
    //        $('#myModal').on('shown.bs.modal', function () {
    //            $exampleModalClose = $(".modal-header button");
    //            document.activeElement.blur();
    //            $exampleModalClose.focus();
    //        }).modal({

    //            keyboard: true
    //        }, 'show');
    //        bindForm3Grid(this);
    //    });
    //    return false;
    //});



});

function bindForm(dialog) {

    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
         //           $('#myModal').modal('hide');
                    // $('#myModal-Delete').modal('hide');
                    reset();
                    $('#replacetarget').load(result.url);
                    //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent').html(result);
                    bindForm(dialog);
                }
            }
        });
        return false;
    });
}
function bindFormD(dialog) {

    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                    $('#myModal-Delete').modal('hide');
                    $('#replacetarget').load(result.url); //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent-Delete').html(result);
                    bindFormD(dialog);
                }
            }
        });
        return false;
    });
}

function bindFormGrid(dialog) {

    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                    //$('#myModal2').modal('hide');
                    reset();
                    $('#replacetarget2').load(result.url); //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent2').html(result);
                    bindFormD(dialog);
                }
            }
        });
        return false;
    });
}

function bindFormAGrid(dialog) {

    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                    $('#myModal').modal('hide');
                    reset();
                    $('#replacetarget2').load(result.url); //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent').html(result);
                    bindForm(dialog);
                }
            }
        });
        return false;
    });
}

//function bindForm3Grid(dialog) {

//    $('form', dialog).submit(function () {
//        $.ajax({
//            url: this.action,
//            type: this.method,
//            data: $(this).serialize(),
//            success: function (result) {
//                if (result.success) {
//                    //$('#myModal').modal('hide');
//                    $('#myModal-Delete').modal('hide');
//                    reset();
//                    $('#replacetarget3').load(result.url); //  Load data from the server and place the returned HTML into the matched element
//                } else {
//                    $('#myModalContent').html(result);
//                    bindForm(dialog);
//                }
//            }
//        });
//        return false;
//    });
//}

//function bindFormGridThird(dialog) {

//    $('form', dialog).submit(function () {
//        $.ajax({
//            url: this.action,
//            type: this.method,
//            data: $(this).serialize(),
//            success: function (result) {
//                if (result.success) {
//                    //$('#myModal').modal('hide');
//                    $('#myModal3').modal('hide');
//                    $('#replacetarget3').load(result.url); //  Load data from the server and place the returned HTML into the matched element
//                } else {
//                    $('#myModalContent3').html(result);
//                    bindFormD(dialog);
//                }
//            }
//        });
//        return false;
//    });
//}


function reset() {
    //$('input[type=text]').val('');
    //$('textarea').val('');
    $('#Cheque').val('');
    $('#PO').val('');
    $('#ManualNo').val('');
    $('#DebitAmount').val(0);
    $('#CreditAmount').val(0);
    $('#Quantity').val(0);
    $('#Quantity2').val(0);
    $('#Quantity3').val(0);
    $('#RejectQty').val(0);

    $('#Whperc').val(0);
    $('#Rate').val(0);
    $('#Amount').val(0);
    $('#Packing').val(0);
    $('#Pcs').val(0);
    $('#Tax').val(0);
    $('#TaxAmount').val(0);
    $('#WhTax').val(0);
    $('#WhTaxAmount').val(0);
    $('#FGst').val(0);
    $('#NetAmount').val(0);
    $("#DepartmentID").selectpicker('refresh');

    $('#LessWhAmt').val(0);

}