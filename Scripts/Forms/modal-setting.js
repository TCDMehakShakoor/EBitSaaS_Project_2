$(function () {
    $.ajaxSetup({ cache: false });
});
//function addSearchControl(json) {
//    $("#myGrid thead").append($("#myGrid thead tr:first").clone());
//    $("#myGrid thead tr:eq(1) th").each(function (index) {
//        $(this).replaceWith('<th><input type="text" ' + $(this).html() + '"></input></th>');

//        var searchControl = $("#myGrid thead tr:eq(1) th:eq(" + index + ") input");
//        searchControl.on('keyup', function () {

//            emptable.columns(index).search(searchControl.val).draw();
//        });
//    });

//}
function ShowModelDelete(action, controller, id) {
    $('#myModalContent-Delete').load(controller + "/" + action + "?id=" + id, function () {
        $('#myModal-Delete').on('shown.bs.modal', function () {
            $exampleModalClose = $(".modal-header button");
            document.activeElement.blur();
            $exampleModalClose.focus();
        }).modal({
            keyboard: true
        }, 'show');
        bindFormDelete(this);
    });
    return false;
};
function bindFormDelete(dialog) {
    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize(),
            success: function (result) {
                if (result.success) {
                    $('#myModal-Delete').modal('hide');
                    emptable.ajax.reload();
                } else {
                    $('#myModalContent-Delete').html(result);
                    bindFormDelete(dialog);
                }
            }
        });
        return false;
    });
}

function ShowModel(action, controller, id) {
    // hide dropdown if any (this is used wehen invoking modal from link in bootstrap dropdown )
    //$(e.target).closest('.btn-group').children('.dropdown-toggle').dropdown('toggle');

    $('#myModalContent').load(controller + "/" + action + "?id=" + id, function () {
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
                    window.location.href = result.url;
                    //location = location.href;
                    emptable.ajax.reload();
                    //$('#replacetarget').load(result.url); //  Load data from the server and place the returned HTML into the matched element
                } else {
                    $('#myModalContent').html(result);
                    bindForm(dialog);
                }
            }
        });
        return false;
    });
}
$(function () {
    $.ajaxSetup({ cache: false });

    $("a[data-modal]").on("click", function (e) {
        // hide dropdown if any (this is used wehen invoking modal from link in bootstrap dropdown )
        //$(e.target).closest('.btn-group').children('.dropdown-toggle').dropdown('toggle');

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
});

