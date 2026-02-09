var emptable
$(document).ready(function () {
    var val = document.getElementById('cInPutType').value;
    emptable = $('#myGrid').DataTable({
       
        "dom": "<'row'<'col-sm-3'l><'col-sm-6 text-center'B><'col-sm-3'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'f>>",  
        "bInfo": false,
        "bFilter": false,

        "ajax": {
            "url": "../MonthlySalary/GetGata/",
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
                      //button += '<a  onclick=\'ShowModel("Edit", "MonthlySalary", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';
                      button += '<a href="MonthlySalary/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';

                      //<a onclick=\'ShowModel("Attachment", "EmployeAdvance", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a>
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
            sWidth: '13%',
            "data": "Voucher"
        },
        {
            sWidth: '40%',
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
                              button += '<a  onclick=\'ShowModelDelete("Delete", "MonthlySalary", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';                              
                              return button;
                          }


                      }




        ],
        

    });
    $("#FDate, #TDate, #ActCode").bind("propertychange change keyup paste input", function () {
        emptable.ajax.reload();
    });

});


