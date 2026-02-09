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
            "url": "../ManualAttendance/GetGata/",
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
                      button += '<a  onclick=\'ShowModel("Edit", "ManualAttendance", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';
                      return button;
                  }


              },

        {
            sWidth: '20%',
            "data": "Book"
        },
        {
            sWidth: '10%',
            "data": "Date",
            render: function (jsonDate) {
                var date = new Date(parseInt(jsonDate.substr(6)));
                var month = date.getMonth() + 1;
                return month + "/" + date.getDate() + "/" + date.getFullYear();
            }

        },

        {
        sWidth: '50%',
        "data": "Voucher"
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
                              button += '<a  onclick=\'ShowModel("Delete", "ManualAttendance", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });

    $('#Search').keyup(function () {
        myGrid.search($(this).val()).draw();
    });
});



