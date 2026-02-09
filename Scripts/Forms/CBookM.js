var emptable
$(document).ready(function () {
    //var Company = $('select#Company option:selected').text();
    //var Book = $('select#Book option:selected').text();
    //var FDate = $('#FDate').val();
    //var TDate = $('#TDate').val();
    var val = document.getElementById('cInPutType').value;
     emptable = $('#myGrid').DataTable({
        "dom": "<'row'<'col-sm-3'l><'col-sm-6 text-center'B><'col-sm-3'p>>" +
    "<'row'<'col-sm-12'tr>>" +
    "<'row'<'col-sm-5'i><'col-sm-7'i>>",

        "bInfo": false,
        "bFilter": true,
        "pageLength": -1,
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
        "ajax": {
            "url": "../CashReceipt/GetGata/",
            "data": function ( d ) {
                d.InPutType = val;
                d.Company = $('select#Company option:selected').val();
                d.Book = $('select#Book option:selected').val();
                d.FDate = $('#FDate').val();
                d.TDate = $('#TDate').val();
            },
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
                      //onclick=\'ShowModel("Edit", "CBookM", ' + data + ')\'
                      button += '<a href="CashReceipt/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a>  <a href="CashReceipt/Print/' + data + '?InputType=' + val + '"  class="btn btn-default" target = "_blank"><span class="glyphicon glyphicon-print"></span></a>';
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
            sWidth: '12%',
            "data": "VoucherNo"
        },
        {
            sWidth: '13%',
            "data": "Voucher"
        },
        {
            sWidth: '15%',
            "data": "Book"
        },
        {
            sWidth: '25%',
            "data": "Remarks"
        },

        {
            sWidth: '10%',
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
                              button += '<a  onclick=\'ShowModelDelete("Delete","CashReceipt",' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        
        
        //"fnInitComplete": function(oSettings,json){
        //addSearchControl(json);
        //}

    });
   

    //$("#FDate, #TDate, #Book, #Company").bind("propertychange change keyup paste input", function () {
    //    emptable.ajax.reload();
    //});
     $("#Book, #Company").bind("propertychange change keyup paste input", function () {
         emptable.ajax.reload();
     });
     $("#FDate, #TDate").bind("focusout", function () {
         emptable.ajax.reload();
     });

     $("#Search").bind("propertychange change keyup paste input", function () {

         emptable.search($('#Search').val()).draw();

     });

    //$('#btnSearch').click(function () {      

    //    emptable.ajax.reload();
        
    //});

});


//$(function () {
//    $.ajaxSetup({ cache: false });
//});

//function ShowModel(action, controller, id) {


//    $('#myModalContent').load(controller + "/" + action + "?id=" + id, function () {
//        $('#myModal').modal({

//            keyboard: true
//        }, 'show');
//        bindForm(this);
//    });
//    return false;
//};
//function bindForm(dialog) {
//    $('form', dialog).submit(function () {
//        $.ajax({
//            url: this.action,
//            type: this.method,
//            data: $(this).serialize(),
//            success: function (result) {
//                if (result.success) {
//                    $('#myModal').modal('hide');
//                    window.location.href = result.url;
//                    emptable.ajax.reload();
//                } else {
//                    $('#myModalContent').html(result);
//                    bindForm(dialog);
//                }
//            }
//        });
//        return false;
//    });
//}
//$(function () {
//    $.ajaxSetup({ cache: false });

//    $("a[data-modal]").on("click", function (e) {

//        $('#myModalContent').load(this.href, function () {
//            $('#myModal').modal({
//                keyboard: true
//            }, 'show');
//            bindForm(this);
//        });
//        return false;
//    });
//});

