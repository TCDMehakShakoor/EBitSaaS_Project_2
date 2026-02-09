var myGrid;
$(document).ready(function () {
    myGrid = $('#myGrid').DataTable({
        "ajax": {
            //"url": '../RightsRoles/GetRightsRoles/' + ViewBag.id + '',
            //"url": "../RightsRoles/GetRightsRoles/2",
            "url": '../RightsRoles/GetRightsRoles/2',
          
            
            "dataSrc": ""
        },
        "columns": [
              {
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",

                  "data": "RightsID",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      button += '<a  onclick=\'ShowModel("Edit", "RightsRoles", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a>';
                      return button;
                      //data =  @Html.ActionLink("About", "About", new { id = 1 })
                      //data = '<a class="glyphicon glyphicon-pencil" data-modal="" href="Home/Edit/' + row.ID + '"></a>';
                      //    return '<a href="@Url.Action("Edit","Asset")?id=' + data + '" class="editAsset">Edit</a> | <a href="@Url.Action("Details","Asset")?id=' + data + '">Details</a> | <a href="@Url.Action("Delete","Asset")?id=' + data + '">Delete</a>';
                      //return '<a href="@Url.Action("Edit","Home")?id=' + data + '" class="editAsset">Edit</a>';
                      //data = '<a href="@Url.Action("Edit","Home"),new { id = ' + row.ID + ' }" class="editAsset">Edit</a>';
                      //return data;
                  }


              },
        { "data": "MenuName" },
        { "data": "Insert" },
        { "data": "UPdate" },
        { "data": "remove" },
        { "data": "View" },

                      {
                          "orderable": false,
                          "data": null,
                          "defaultContent": "",
                          "sClass": "DeleteButton",
                          "data": "RightsID",
                          "searchable": false,
                          "sortable": false,
                          "render": function (data, type, row, meta) {
                              var button = '';
                              button += '<a  onclick=\'ShowModel("Delete", "RightsRoles", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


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

