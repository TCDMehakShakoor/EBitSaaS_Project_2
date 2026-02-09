$(function () {
    $.ajaxSetup({ cache: false });




    $("#Table3").on('click', '#ThirdGridButton', function () {
        $('#myModalContent-Delete3').load(this.href, function () {
            $('#myModal-Delete3').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({

                keyboard: true
            }, 'show');
            bindFormGridThird(this);
        });
        return false;
    });

    $("#Table3").on('click', '#ThirdGridAddButton', function () {
        $('#myModalContent3').load(this.href, function () {
            $('#myModal3').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({

                keyboard: true
            }, 'show');
            bindForm3Grid(this);
        });
        return false;
    });



});




function bindForm3Grid(dialog) {

    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                   // $('#myModal-Delete').modal('hide');
                    reset();
                    $('#replacetarget3').load(result.url); //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent3').html(result);
                    bindForm(dialog);
                }
            }
        });
        return false;
    });
}

function bindFormGridThird(dialog) {

    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                    $('#myModal-Delete3').modal('hide');
                    $('#replacetarget3').load(result.url); //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent-Delete3').html(result);
                    bindFormGridThird(dialog);
                }
            }
        });
        return false;
    });
}


function reset() {
    //$('input[type=text]').val('');
    //$('textarea').val('');
    $('#Cheque').val('');
    $('#PO').val('');
    $('#ManualNo').val('');
    $('#DebitAmount').val(0);
    $('#CreditAmount').val(0);
    $('#Quantity').val(0);
    $('#Whperc').val(0);
    $('#Rate').val(0);
    $('#Amount').val(0);
    $('#Packing').val(0);
    $('#Pcs').val(0);
    $("#DepartmentID").selectpicker('refresh');


}