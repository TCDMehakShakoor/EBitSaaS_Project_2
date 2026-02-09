var emptable
$(document).ready(function () {
    //var Company = $('select#Company option:selected').val();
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
        //"serverSide": true,
        "ajax": {
            "url": "../BankReceipt/GetGata/",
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
                  sWidth: '13%',
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",                  
                  "data": "Id",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      //onclick=\'ShowModel("Edit", "BankReceipt", ' + data + ')\'
                      button += '<a href="BankReceipt/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a>  <a href="BankReceipt/Print/'+data+'?InputType='+val+'"  class="btn btn-default" target = "_blank"><span class="glyphicon glyphicon-print"></span></a>';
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
            sWidth: '10%',
            "data": "VoucherNo"
            //render: function (jsonDate) {
            //    var date = new Date(ParesInt(jsonDate.substr(6)));
            //    var month = date.getMonth() + 1;
            //    return date.getDate() + "/" + month + "/" + date.getFullYear();
            //}
        },
        {
            sWidth: '10%',
            "data": "Voucher"
        },
        {
            sWidth: '35%',
            "data": "Book"
        },
        
        {
            sWidth: '15%',
            "data": "Cheque"
        }
        ,
             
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
                              button += '<a  onclick=\'ShowModelDelete("Delete", "BankReceipt", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });
   
     $("#Book, #Company").bind("propertychange change keyup paste input", function () {
         emptable.ajax.reload();
     });
     $("#FDate, #TDate").bind("focusout", function () {
         emptable.ajax.reload();
     });
  
  



    //$("#Search").bind("propertychange change keyup paste input", function () {

    //   emptable.search($('#Search').val()).draw();

    //});

    $('#Search').keyup(function () {
        emptable.search($(this).val()).draw();
    });



  
});


