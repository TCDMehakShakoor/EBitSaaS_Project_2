var myGrid;
$(document).ready(function () {
    myGrid = $('#myGrid').DataTable({
        //"dom": '<"pull-left"f><"pull-right"l>tip',
        //"bInfo": false,

        "dom": "<'row'<'col-sm-2'l><'col-sm-10'p>>" +
    "<'row'<'col-sm-12'tr>>" +
 "<'row'<'col-sm-5'i><'col-sm-7'p>>",
        "bInfo": false,
        "pageLength": -1,
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
        "ajax": {
            "url": "../Users/GetGata/",
            "dataSrc": ""
        },
        "columns": [
              {
                  sWidth: '18%',
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",

                  "data": "UserID",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      button += '<a  onclick=\'ShowModel("Edit", "Users", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> <a onclick=\'ShowModel("Selected", "Users", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-eye-open"></span></a> <a onclick=\'ShowModel("Attachment", "Users", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a> <a href="Users/AccountRoles/' + data + '" class="btn btn-default"><span class="glyphicon glyphicon glyphicon-lock"></span></a>';
                      return button;
                  }


              },
            {
                sWidth: '4%',
                "data": "UserName"
            },

        {
            sWidth: '40%',
            "data": "UserName"
        },
        {
            sWidth: '28%',
            "data": "UserEmail"
        },

                      {
                          sWidth: '10%',
                          "orderable": false,
                          "data": null,
                          "defaultContent": "",
                          "sClass": "DeleteButton",
                          "data": "UserID",
                          "searchable": false,
                          "sortable": false,
                          "render": function (data, type, row, meta) {
                              var button = '';
                              button += '<a  onclick=\'ShowModel("Delete", "Users", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }

                      }
        ]

    });
    myGrid.on('order.dt search.dt', function () {
        myGrid.column(1, { search: 'applied', order: 'applied' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1;
        });
    }).draw();
    $("#Search").bind("propertychange change keyup paste input", function () {
        myGrid.search($('#Search').val()).draw();
    });
});


$(function () {
    $.ajaxSetup({ cache: false });
});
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

