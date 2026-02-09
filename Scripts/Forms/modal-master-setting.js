function ShowModel(action, controller, id) {
    $('#myModalContent').load(controller + "/" + action + "?id=" + id, function () {
        $('#myModal').on('shown.bs.modal', function () {
            $exampleModalClose = $(".modal-header button");
            document.activeElement.blur();
            $exampleModalClose.focus();
        }).modal({
            keyboard: true
        }, 'show');
        bindForm(this);
    });
    return false;
};
function bindForm(dialog) {
    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    $('#myModal').modal('hide');

                    myGrid.ajax.reload();
                } else {
                    $('#myModalContent').html(result);
                    bindForm(dialog);
                }
            }
        });
        return false;
    });
}
function bindFormAdd(dialog) {
    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                    reset();
              
                    myGrid.ajax.reload();
                } else {
                    $('#myModalContent').html(result);

                    bindFormAdd(dialog);
                }
            }
        });
        return false;
    });
}
$(function () {
    $.ajaxSetup({ cache: false });
    $("a[data-modal]").on("click", function (e) {
        $('#myModalContent').load(this.href, function () {
            $('#myModal').on('shown.bs.modal', function () {
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
            }).modal({
                keyboard: true
            }, 'show');
            bindFormAdd(this);
        });
        return false;
    });
});
function reset() {
    $('input[type=text]').val('');
    $('textarea').val('');
    //ITem
    $("#LocationID").selectpicker("refresh");
    $("#CategoryID").selectpicker("refresh");
    $("#UnitID").selectpicker("refresh");
    $('#Packing').val(1);
    //Category
    $("#INVActID").selectpicker("refresh");
    $("#WIPActID").selectpicker("refresh");
    $("#COSActID").selectpicker("refresh");
    $("#SLActID").selectpicker("refresh");
    $("#SLRActID").selectpicker("refresh");

    //Favor FIle
    
    $("#ActCode").selectpicker("refresh");

    
}



