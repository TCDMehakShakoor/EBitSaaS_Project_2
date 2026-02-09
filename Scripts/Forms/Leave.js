var myGrid
$(document).ready(function () {
    myGrid = $('#myGrid').DataTable({
        "order": [[1, "asc"]],
        "dom": "<'row'<'col-sm-2'l><'col-sm-10'p>>" +
            "<'row'<'col-sm-12'tr>>" +
            "<'row'<'col-sm-5'i><'col-sm-7'p>>",
        "bFilter": true,
        "bInfo": false,
        "ajax": {
            "url": "../Leave/GetGata/",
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
                      button += '<a  onclick=\'ShowModel("Edit", "Leave", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> <a onclick=\'ShowModel("Attachment", "Leave", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a>';
                      return button;
                  }


              },
              {
                  sWidth: '10%',
                  "data": "TotalSeqNo"
                  }
              ,
        {
            sWidth: '20%',
            "data": "Book"
        },
        {
        sWidth: '30%',
        "data": "Voucher"
        },
        {
            sWidth: '10%',
            "data": "InputType"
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
                              button += '<a  onclick=\'ShowModel("Delete", "Leave", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });
    //$("#FDate, #TDate, #ActCode, #Company").bind("propertychange change keyup paste input", function () {
    //    emptable.ajax.reload();
    //});
    //myGrid.on('order.dt search.dt', function () {
    //    myGrid.column(1, { search: 'applied', order: 'applied' }).nodes().each(function (cell, i) {
    //        cell.innerHTML = i + 1;
    //    });
    //}).draw();
    //$("#Search").bind("propertychange change keyup paste input", function () {
    //    myGrid.search($('#Search').val()).draw();
    //});
    $('#Search').keyup(function () {
        myGrid.search($(this).val()).draw();
    });
});



