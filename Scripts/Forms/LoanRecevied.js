function format(d) {
    return '<pre><table >' +
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.ChequeT + '</b></span>' + d.Cheque + '</td>' +
        '</tr>' +        
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.InvoiceAmtT + '</b></span>' + d.InvoiceAmt + '</td>' +
        '</tr>' +        
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.DTitle + '</b></span>' + d.Descriptions + '</td>' +
        '</tr>' +
    '</table></pre>';
}
var emptable
$(document).ready(function () {
    //var val = document.getElementById('cInPutType').value;
    emptable = $('#myGrid').DataTable({
        "order": [[2, "asc"]],
        //"createdRow": function (row, data, dataIndex) {
        //    var obj = eval(data);
        //    if (Number(obj["Posted"]) == 1) {       
        //        $(row).addClass("cPosted");
        //        } else if (Number(obj["Selected"]) == 1) {
        //            $(row).addClass(" cSelected");
        //        }
        //},
        "dom": "<'row'<'col-sm-3'l><'col-sm-6 text-center'B><'col-sm-3'p>>" +
                 "<'row'<'col-sm-12'tr>>" +
                 "<'row'<'col-sm-5'i><'col-sm-7'i>>",

        "bInfo": false,
        "bFilter": true,
        //"bFilter": false,

        "ajax": {
            "url": "../LoanRecevied/GetGata/",
            "data": function (d) {
                d.Company = $('select#Company option:selected').val();
                d.ActCode = $('select#ActCode option:selected').val();
                d.FDate = $('#FDate').val();
                d.TDate = $('#TDate').val();
            },
            "dataSrc": ""
            },
        
        "columns": [
              {
                  sWidth: '5%',
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",                  
                  "data": "Id",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      button += '<a href="LoanRecevied/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';
                      return button;
                  }
              }, 
            {
                sWidth: '3%',
                "className": 'details-control',
                "data": null,
                "defaultContent": ""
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
            sWidth: '10%',
            "data": "Voucher"
        },
        {
            sWidth: '23%',
            "data": "AccountName"
        },
        {
            sWidth: '22%',
            "data": "Book"
        },
        {
            sWidth: '10%',
            "data": "IVoucher"
        //},
        
        //{
        //    sWidth: '10%',
        //    "data": "ChkDate",
        //    render: function (jsonDate) {
        //        var date = new Date(parseInt(jsonDate.substr(6)));
        //        var month = date.getMonth() + 1;
        //        return month + "/" + date.getDate() + "/" + date.getFullYear();
        //    }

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
                              button += '<a  onclick=\'ShowModelDelete("Delete", "LoanRecevied", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });

    $('#myGrid tbody').on('click', 'td.details-control', function () {
        var tr = $(this).closest('tr');
        var row = emptable.row(tr);
        if (row.child.isShown()) {
            row.child.hide();
            tr.removeClass('shown');
        }
        else {
            row.child(format(row.data())).show();
            tr.addClass('shown');
        }
    });
    $("#Search").bind("propertychange change keyup paste input", function () {

        emptable.search($('#Search').val()).draw();

    });

    $("#FDate, #TDate, #Company").bind("propertychange change keyup paste input", function () {
        emptable.ajax.reload();
    });

});

