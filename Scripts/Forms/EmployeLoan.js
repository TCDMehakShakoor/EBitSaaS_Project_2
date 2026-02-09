var myGrid;
$(document).ready(function () {
    var val = document.getElementById('cInPutType').value;
    myGrid = $('#myGrid').DataTable({
        "createdRow": function (row, data, dataIndex) {
            var obj = eval(data);
            if (Number(obj["TotalSeqNo"]) == 1) {
                $(row).addClass("cLock");
            } else if (Number(obj["TotalSeqNo"]) == 0) {
                $(row).addClass("cDefault");
            }
        },
        "dom": "<'row'<'col-sm-3'l><'col-sm-6 text-center'B><'col-sm-3'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'f>>",  
        "bInfo": false,
        "bFilter": false,

        "ajax": {
            "url": "../EmployeLoan/GetGata/",
            "data": function ( d ) {
                d.InPutType = val;
              
                d.ActCode = $('select#ActCode option:selected').val();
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
                      button += '<a  onclick=\'ShowModel("Edit", "EmployeLoan", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';
                      //<a onclick=\'ShowModel("Attachment", "EmployeLoan", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a>
                      return button;
                  }


              },
        {
            sWidth: '12%',
            "data": "Date",
            render: function (jsonDate) {
                var date = new Date(parseInt(jsonDate.substr(6)));
                var month = date.getMonth() + 1;
                return month + "/" + date.getDate() + "/" + date.getFullYear();
            }
        },
        {
            sWidth: '8%',
            "data": "Voucher"
        },
        {
            sWidth: '18%',
            "data": "EmployeeName"
        },
        {
            sWidth: '20%',
            "data": "Book"
        }
        //},
        //{
        //    sWidth: '5%',
        //    "data": "TotalSeqNo", "sClass": "SeqCenter"
            //}
            ,
        {
            sWidth: '15%',
            "data": "Amount", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
        },
        {
            sWidth: '10%',
            "data": "IntAmount", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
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
                              button += '<a  onclick=\'ShowModel("Delete", "EmployeLoan", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });
    $("#FDate, #TDate, #ActCode").bind("propertychange change keyup paste input", function () {
        myGrid.ajax.reload();
    });

});



