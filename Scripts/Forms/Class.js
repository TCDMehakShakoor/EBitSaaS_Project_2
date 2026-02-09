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
            "url": "../Class/GetGata/",
            "dataSrc": ""
        },
        "columns": [
            {
                sWidth: '5%',
                "orderable": false,
                "data": null,
                "defaultContent": "",
                "data": "ID",
                "searchable": false,
                "sortable": false,
                "render": function (data, type, row, meta) {
                    var button = '';
//                    button += '<a  onclick=\'ShowModel("Edit", "Class", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a>';
                    button += '<a href="Class/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil">';

                    return button;
                }
            },
            {
                sWidth: '5%',
                "data": "Name"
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
                    button += '<a  onclick=\'ShowModelDelete("Delete", "Class", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                    return button;
                }
            }
        ]
    });
    emptable.on('order.dt search.dt', function () {
        emptable.column(1, { search: 'applied', order: 'applied' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1;
        });
    }).draw();
    //$("#Search").bind("propertychange change keyup paste input", function () {
    //    emptable.search($('#Search').val()).draw();
    //});
    $('#Search').keyup(function () {
        emptable.search($(this).val()).draw();
    });
});
