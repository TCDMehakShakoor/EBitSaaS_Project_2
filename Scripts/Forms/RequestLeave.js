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
            "url": "../RequestLeave/GetGata/",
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
                        button += '<a  onclick=\'ShowModel("Edit", "RequestLeave", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> <a onclick=\'ShowModel("Attachment", "Leave", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a>';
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
            sWidth: '40%',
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
                              button += '<a  onclick=\'ShowModel("Delete", "RequestLeave", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],


    });
 
    $('#Search').keyup(function () {
        myGrid.search($(this).val()).draw();
    });
});



