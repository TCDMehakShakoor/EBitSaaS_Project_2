var myGrid;
$(document).ready(function () {
    myGrid = $('#myGrid').DataTable({
        "dom": '<"pull-left"f><"pull-Right"p>',
        "pageLength": 25,
        "ajax": {
            "url": "../ReportGrid/GetGata/",
            "dataSrc": ""
        },
        "columns": [
                      {
                           sWidth: '9%' ,
                          "data": "MenuID",
                          "searchable": false,
                          "sortable": false,
                          "render": function (data, type, row, meta) {
                              var button = '';
                              button += '<a href="ReportShooter/' + data + '" class="btn btn-default"><span class="glyphicon glyphicon-hand-right"></span> <span>Run</span></a>';
                              return button;
                          }

                      },

        {
            "sortable": false,
            "data": "MenuName"
        }

            
        ]

    });
  
 });


$(function () {
    $.ajaxSetup({ cache: false });
});
function ShowModel(action, controller, id) {
    // hide dropdown if any (this is used wehen invoking modal from link in bootstrap dropdown )
    //$(e.target).closest('.btn-group').children('.dropdown-toggle').dropdown('toggle');

    $('#myModalContent').load(controller + "/" + action + "?id=" + id, function () {
        $('#myModal').modal({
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

                    myGrid.ajax.reload();
                    //location = location.href;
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
            $('#myModal').modal({
                /*backdrop: 'static',*/
                keyboard: true
            }, 'show');
            bindForm(this);
        });
        return false;
    });
});

