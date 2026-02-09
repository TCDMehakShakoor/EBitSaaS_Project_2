var emptable
$(document).ready(function () {
    //var Company = $('select#Company option:selected').text();
    //var Book = $('select#Book option:selected').text();
    //var FDate = $('#FDate').val();
    //var TDate = $('#TDate').val();
    var val = document.getElementById('cInPutType').value;
     emptable = $('#myGrid').DataTable({
        //"dom": '<"pull-right"l>pl',
        //"dom": '<"top"lp>',
        "dom": "<'row'<'col-sm-3'l><'col-sm-6 text-center'B><'col-sm-3'p>>" +
    "<'row'<'col-sm-12'tr>>" +
    "<'row'<'col-sm-5'i><'col-sm-7'f>>",

        "bInfo": false,
        "bFilter": false,
        "pageLength": -1,
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
        "ajax": {
            "url": "../GeneralJournal/GetGata/",
            "data": function ( d ) {
                d.InPutType = val;
                d.Company = $('select#Company option:selected').val();
                d.FDate = $('#FDate').val();
                d.TDate = $('#TDate').val();
            },
            "dataSrc": ""
        },
        "columns": [
              {
                  sWidth: '15%',
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",                  
                  "data": "Id",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      //onclick=\'ShowModel("Edit", "GeneralJournal", ' + data + ')\'
                      button += '<a href="GeneralJournal/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a>  <a href="GeneralJournal/Print/'+data+'?InputType='+val+'"  class="btn btn-default" target = "_blank"><span class="glyphicon glyphicon-print"></span></a>';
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
            sWidth: '12%',
            "data": "Date",
            render: function (jsonDate) {
                var date = new Date(parseInt(jsonDate.substr(6)));
                var month = date.getMonth() + 1;
                return month + "/" + date.getDate() + "/" + date.getFullYear();
            }
            //render: function (jsonDate) {
            //    var date = new Date(ParesInt(jsonDate.substr(6)));
            //    var month = date.getMonth() + 1;
            //    return date.getDate() + "/" + month + "/" + date.getFullYear();
            //}
        },
        {
            sWidth: '22%',
            "data": "Voucher"
        },
        {
            sWidth: '5%',
            "data": "TotalSeqNo", "sClass": "SeqCenter"
        },
        //{ "data": "Amount", "autoWidth": true },
        {
            sWidth: '20%',
            "data": "Debit", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
        },
        {
            sWidth: '20%',
            "data": "Credit", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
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
                              button += '<a  onclick=\'ShowModelDelete("Delete", "GeneralJournal", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        
        //"fnInitComplete": function(oSettings,json){
        //addSearchControl(json);
        //}

    });
   
    $("#FDate, #TDate, #Book, #Company").bind("propertychange change keyup paste input", function () {
        emptable.ajax.reload();
    });

    //$('#btnSearch').click(function () {      

    //    emptable.ajax.reload();

    //});
  
});

