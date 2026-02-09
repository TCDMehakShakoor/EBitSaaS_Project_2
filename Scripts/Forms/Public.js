var myGrid
$(document).ready(function () {
 
    myGrid = $('#myGrid').DataTable({
        
        "order": [[1, "asc"]],
        "dom": "<'row'<'col-sm-2'l><'col-sm-10'p>>" +
            "<'row'<'col-sm-12'tr>>" +
            "<'row'<'col-sm-5'i><'col-sm-7'p>>",
        "bInfo": false,
        "bFilter": true,

        "ajax": {
            "url": "../Public/GetGata/",            
            "dataSrc": ""
        },
        "columns": [
              {
                  sWidth: '10%',
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",                  
                  "data": "Id",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      button += '<a  onclick=\'ShowModel("Edit", "Public", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> <a onclick=\'ShowModel("Attachment", "Public", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a>';
                      return button;
                  }


              },
  {
      sWidth: '20%',
      "data": "Remarks"
  },
        {
            sWidth: '50%',
            "data": "Voucher"
        },      
        {
            sWidth: '15%',
            "data": "Amount", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
        },

                      {
                          sWidth: '5%',
                          "orderable": false,
                          "data": null,
                          "defaultContent": "",
                          "sClass": "DeleteButton",
                          "data": "Id",
                          "searchable": false,
                          "sortable": false,
                          "render": function (data, type, row, meta) {
                              var button = '';
                              button += '<a  onclick=\'ShowModel("Delete", "Public", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });
    //$("#FDate, #TDate, #ActCode, #Company").bind("propertychange change keyup paste input", function () {
    //    emptable.ajax.reload();
    //});
    $('#Search').keyup(function () {
        myGrid.search($(this).val()).draw();
    });

});


$(function () {
    $.ajaxSetup({ cache: false });
});

function ShowModel(action, controller, id) {
    $('#myModalContent').load(controller + "/" + action + "?id=" + id, function () {
        $('#myModal').modal({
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
                 //   window.location.href = result.url;
                    emptable.ajax.reload();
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

        $('#myModalContent').load(this.href, function () {
            $('#myModal').modal({
                keyboard: true
            }, 'show');
            bindForm(this);
        });
        return false;
    });
});

