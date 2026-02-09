function format(d) {
    return '<pre><table>' +
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.INVTitle + '</b></span>' + d.INVName + '</td>' +
        '</tr>' +
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.WIPTitle + '</b></span>' + d.WIPName + '</td>' +
        '</tr>' +
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.COSTitle + '</b></span>' + d.COSName + '</td>' +
        '</tr>' +
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.SLTitle + '</b></span>' + d.SLName + '</td>' +
        '</tr>' +
        '<tr>' +
            '<td><span><b style="color: #3276b1;">' + d.SLRTitle + '</b></span>' + d.SLRName + '</td>' +
        '</tr>' +
    '</table></pre>';
}
var myGrid;
$(document).ready(function () {
    myGrid = $('#myGrid').DataTable({
        "order": [[1, "asc"]],
        "dom": "<'row'<'col-sm-2'l><'col-sm-10'p>>" +
            "<'row'<'col-sm-12'tr>>" +
            "<'row'<'col-sm-5'i><'col-sm-7'p>>",
        "bFilter": true,
        "responsive": true,
        "bInfo": false,
        "pageLength": -1,
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
        "ajax": {
            "url": "../Category/GetGata/",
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
                    button += '<a  onclick=\'ShowModel("Edit", "Category", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> ';
                    return button;
                }
            },
            {
                "className": 'details-control',
                "data": null,
                "defaultContent": ""
            },
            {
                sWidth: '5%',
                "data": "Name"
            },
            {
                sWidth: '30%',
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
                    button += '<a  onclick=\'ShowModelNormal("Delete", "Category", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                    return button;
                }
            }
        ]
    });
    myGrid.on('order.dt search.dt', function () {
        myGrid.column(2, { search: 'applied', order: 'applied' }).nodes().each(function (cell, i) {
            cell.innerHTML = i + 1;
        });
    }).draw();
    $('#myGrid tbody').on('click', 'td.details-control', function () {
        var tr = $(this).closest('tr');
        var row = myGrid.row(tr);
        if (row.child.isShown()) {
            row.child.hide();
            tr.removeClass('shown');
        }
        else {
            row.child(format(row.data())).show();
            tr.addClass('shown');
        }
    });
    //$("#Search").bind("propertychange change keyup paste input", function () {
    //    myGrid.search($('#Search').val()).draw();
    //});

    $('#Search').keyup(function () {
        myGrid.search($(this).val()).draw();
    });
});
