function ShowModelNormal(action, controller, id) {
    $('#myModalContent-Normal').load(controller + "/" + action + "?id=" + id, function () {
        $('#myModal-Normal').on('shown.bs.modal', function () {
            $exampleModalClose = $(".modal-header button");
            document.activeElement.blur();
            $exampleModalClose.focus();
        }).modal({
            keyboard: true
        }, 'show');
        bindFormNormal(this);
    });
    return false;
};
function bindFormNormal(dialog) {
    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    $('#myModal-Normal').modal('hide');
                    myGrid.ajax.reload();
                } else {
                    $('#myModalContent-Normal').html(result);
                    bindFormNormal(dialog);
                }
            }
        });
        return false;
    });
}

