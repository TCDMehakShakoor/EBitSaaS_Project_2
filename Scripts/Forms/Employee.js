var emptable;
$(document).ready(function () {
    emptable = $('#myGrid').DataTable({
        "order": [[1, "asc"]],
        "dom": "<'row'<'col-sm-2'l><'col-sm-10'p>>" +
            "<'row'<'col-sm-12'tr>>" +
            "<'row'<'col-sm-5'i><'col-sm-7'p>>",
        "bFilter": true,
        "bInfo": false,
        "ajax": {
            "url": "../Employee/GetGata/",
            "dataSrc": ""
        },
        "columns": [
            {
                sWidth: '10%',
                "orderable": false,
                "data": null,
                "defaultContent": "",
                "data": "ID",
                "searchable": false,
                "sortable": false,
                "render": function (data, type, row, meta) {
                    var button = '';
//                    button += '<a  onclick=\'ShowModel("Edit", "Employee", ' + data + ')\' Class="btn btn-default"><span Class="glyphicon glyphicon-pencil"></span></a>';
                    button += '<a href="Employee/Edit/' + data + '"  Class="btn btn-default"><span Class="glyphicon glyphicon-pencil"> <a onclick=\'ShowModel("Attachment", "Employee", ' + data + ')\'  class="btn btn-default"><span class="glyphicon glyphicon-paperclip"></span></a>';

                    return button;
                }
            },
         
            {
                sWidth: '35%',
                "data": "Name"
            },
            {
                sWidth: '50%',
                "data": "Description"
            },
            {
                sWidth: '5%',
                "orderable": false,
                "data": null,
                "defaultContent": "",
                "sClass": "DeleteButton",
                "data": "ID",
                "searchable": false,
                "sortable": false,
                "render": function (data, type, row, meta) {
                    var button = '';
                    button += '<a  onclick=\'ShowModelDelete("Delete", "Employee", ' + data + ')\' Class="btn btn-danger" ><span Class="glyphicon glyphicon-trash"></span></a> ';
                    return button;
                }
            }
        ]
    });
    //emptable.on('order.dt search.dt', function () {
    //    emptable.column(1, { search: 'applied', order: 'applied' }).nodes().each(function (cell, i) {
    //        cell.innerHTML = i + 1;
    //    });
    //}).draw();
    //$("#Search").bind("propertychange change keyup paste input", function () {
    //    emptable.search($('#Search').val()).draw();
    //});
    $('#Search').keyup(function () {
        emptable.search($(this).val()).draw();
    });
});
