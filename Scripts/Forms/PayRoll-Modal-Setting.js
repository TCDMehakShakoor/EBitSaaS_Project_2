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
                    $('#myModal').modal('hide');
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
    $('#DebitAmount').val(0);
    $('#IntAmount').val(0);
    $("#ItemID").selectpicker('refresh');
    $("#DepartmentID").selectpicker('refresh');
}



