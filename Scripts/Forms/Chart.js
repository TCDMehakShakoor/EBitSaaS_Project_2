var myGrid;
$(document).ready(function () {
    myGrid = $('#myGrid').DataTable({
        //"dom": '<"pull-left"f><"pull-right"l>tip',
        "order": [[ 1, "asc" ]],
        "dom": "<'row'<'col-sm-2'l><'col-sm-10'p>>" +
    "<'row'<'col-sm-12'tr>>" +
    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
        "bInfo": false,
        "bFilter": true,
        "pageLength": -1,
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
        //"scrollY": 400,
        //"scrollCollapse": true,
       
        "ajax": {
            "url": "../Chart/GetGata/",
            "dataSrc": ""
        },
        "columns": [
              {
                  sWidth: '10%',
                  
                  "data": null,
                  "defaultContent": "",
                 
                  "data": "ID",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      button += '<a  onclick=\'ShowModel("Edit", "Chart", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';
                      return button;
                      //data =  @Html.ActionLink("About", "About", new { id = 1 })
                      //data = '<a class="glyphicon glyphicon-pencil" data-modal="" href="Home/Edit/' + row.ID + '"></a>';
                      //    return '<a href="@Url.Action("Edit","Asset")?id=' + data + '" class="editAsset">Edit</a> | <a href="@Url.Action("Details","Asset")?id=' + data + '">Details</a> | <a href="@Url.Action("Delete","Asset")?id=' + data + '">Delete</a>';
                      //return '<a href="@Url.Action("Edit","Home")?id=' + data + '" class="editAsset">Edit</a>';
                      //data = '<a href="@Url.Action("Edit","Home"),new { id = ' + row.ID + ' }" class="editAsset">Edit</a>';
                      //return data;
                  }


              },
        {
       
            sWidth: '65%',
            "data": "Name"
        },
         //{

         //    sWidth: '10%',
         //    "data": "SPersonName"
         //},
        {
            sWidth: '15%',
            "data": "NatureName"
        },
        {
            sWidth: '5%',
            "data": "TypeName"
        },
                      {
                          sWidth: '5%',
                          "orderable": false,
                          "data": null,
                          "defaultContent": "",
                          "sClass": "DeleteButton",
                          "data": "ID",
                          "searchable": false,
                          "sortable": false,
                          "render": function (data, type, row, meta) {
                              var button = '';
                              button += '<a  onclick=\'ShowModel("Delete", "Chart", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ]
    });

    //$("#Search").bind("propertychange change keyup paste input", function () {

    //    myGrid.search($('#Search').val()).draw();
    //    //myGrid.search("Assets").draw();
    //});

    $('#Search').keyup(function () {
        myGrid.search($(this).val()).draw();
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
            keyboard: true
        }, 'show'), function () { $('input:visible:enabled:first', this).focus(); };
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
                    //$("#GroupID").empty();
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
        // hide dropdown if any (this is used wehen invoking modal from link in bootstrap dropdown )
        //$(e.target).closest('.btn-group').children('.dropdown-toggle').dropdown('toggle');
        //alert(this.href);
        $('#myModalContent').load(this.href, function () {
            $('#myModal').on('shown.bs.modal', function () {       
                $exampleModalClose = $(".modal-header button");
                document.activeElement.blur();
                $exampleModalClose.focus();
                }).modal({
                /*backdrop: 'static',*/
                keyboard: true
            }, 'show');
            //$('#myModal').on('shown.bs.modal', function () {
            //    //$(this).find('[autofocus]').focus();
            //    $('input:visible:enabled:first', this).focus();
            //})
            bindFormAdd(this);
        });
        return false;
    });
});

function reset() {
    $('input[type=text]').val('');
    $("#GroupID").selectpicker("refresh");
    $("#NatureID").selectpicker("refresh");
    
    $('#Whperc').val(0);

     $.ajax({
            url: "/Chart/ReturnJSONDataToAJax",
            type: "GET",
            contentType: "application/json; charset=utf-8",
            datatype: JSON,
            success: function (result) {
                $(result).each(function () {
                    $("#GroupID").append($("<option></option>").val(this.ID).html(this.Name));
                });
                $("#GroupID").selectpicker("refresh");
            },
            error: function (data) { }
        });

}
