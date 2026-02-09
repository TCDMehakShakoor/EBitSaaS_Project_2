var emptable
$(document).ready(function () {
    var val = document.getElementById('cInPutType').value;
    emptable = $('#myGrid').DataTable({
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
                "<'row'<'col-sm-5'i><'col-sm-7'P>>",
        "bInfo": false,
        "pageLength": -1,
        "lengthMenu": [[10, 25, 50, -1], [10, 25, 50, "All"]],
        "order": [[3, 'desc']],

        "ajax": {
            "url": "../SingleVoucher/GetGata/",
            "data": function ( d ) {
                d.InPutType = val;
                d.Company = $('select#Company option:selected').val();
                d.ActCode = $('select#ActCode option:selected').val();
                d.BookID = $('select#BookID option:selected').val();
                d.FDate = $('#FDate').val();
                d.TDate = $('#TDate').val();
            },
            "dataSrc": ""
        },
        "columns": [
              {
                  sWidth: '11%',
                  "orderable": false,
                  "data": null,
                  "defaultContent": "",                  
                  "data": "Id",
                  "searchable": false,
                  "sortable": false,
                  "render": function (data, type, row, meta) {
                      var button = '';
                      //button += '<a href="SingleVoucher/Edit/' + data + '"  class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a>  <a href="SingleVoucher/Print/' + data + '?InputType=' + val + '"  class="btn btn-default" target = "_blank"><span class="glyphicon glyphicon-print"></span></a>';
                      button += '<a  onclick=\'ShowModel("Edit", "SingleVoucher", ' + data + ')\' class="btn btn-default"><span class="glyphicon glyphicon-pencil"></span></a> <a href="SingleVoucher/Print/' + data + '?InputType=' + val + '"  class="btn btn-default" target = "_blank"><span class="glyphicon glyphicon-print"></span></a>';
                      return button;
                  }


              },
        //{
        //    sWidth: '12%',
        //    "data": "Date",
        //    render: function (jsonDate) {
        //        var date = new Date(parseInt(jsonDate.substr(6)));
        //        var month = date.getMonth() + 1;
        //        return month + "/" + date.getDate() + "/" + date.getFullYear();
        //    }
        //},
        {
            sWidth: '9%',
            "data": "Voucher",
            render: function (data, type, row, meta) {
                return meta.row + meta.settings._iDisplayStart + 1;
            }
        },
        {
            sWidth: '8%',
            "data": "UserName",
        },
        {
            sWidth: '13%',
            "data": "Voucher",
            render: function (data, type, row) {
                return row.Voucher + '<br>' + moment(row.Date).format('MM/DD/YYYY') ;                
        }
        },
        {
            sWidth: '25%',
            "data": "BookName"
        },
        {
            sWidth: '25%',
            "data": "Book"
        },
        {
            sWidth: '10%',
            "data": "ChqNo",
            render: function (data, type, row) {
                return row.ChqNo + '<br>' + moment(row.ChqDate).format('MM/DD/YYYY') ;

            }
        },
        //{
        //    sWidth: '10%',
        //    "data": "Slip"
        //},
        {
            sWidth: '10%',
            "data": "Amount", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
        },
        {
            sWidth: '5%',
            "data": "TotalSeqNo", "sClass": "SeqCenter", "visible" : false
        },
        {
            sWidth: '15%',
            "data": "Amount2", render: $.fn.dataTable.render.number(',', '.', 2, ''), "sClass": "Amountright"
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
                              button += '<a  onclick=\'ShowModel("Delete", "SingleVoucher", ' + data + ')\' class="btn btn-danger" ><span class="glyphicon glyphicon-trash"></span></a> ';
                              return button;
                          }


                      }




        ],
        

    });
    $("#FDate, #TDate, #ActCode, #Company, #BookID").bind("propertychange change keyup paste input", function () {
        emptable.ajax.reload();
    });
    $('#Search').keyup(function () {
        emptable.search($(this).val()).draw();
    });

});

$(function () {
    $.ajaxSetup({ cache: false });
});

function ShowModel(action, controller, id) {
    $('#myModalContent').load(controller + "/" + action + "?id=" + id, function () {
        $('#myModal').modal({
            keyboard: true
        }, 'show');
        bindForm(this);
    });
    return false;
};

var submit = "";
$(document).on("click", ":submit", function (e) {
    submit = $(this).val();
});

function bindForm(dialog) {
    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize() + "&submit=" + submit,
            success: function (result) {
                if (result.success) {
                    $('#myModal').modal('hide');
                    //   window.location.href = result.url;
                    emptable.ajax.reload();
                    if (submit == "print") {
                        window.open(result.url, '_blank');
                    }
                } else {
                    $('#myModalContent').html(result);
                    bindForm(dialog);
                }
            }
        });
        return false;
    });
}

function bindFormAdd(dialog) {
    $('form', dialog).submit(function () {
        $.ajax({
            url: this.action,
            type: this.method,
            data: $(this).serialize() + "&submit=" + submit,
            success: function (result) {
                if (result.success) {
                    //$('#myModal').modal('hide');
                    //   window.location.href = result.url;
                    emptable.ajax.reload();
                    if (submit == "print") {
                        window.open(result.url, '_blank');
                    }
                } else {
                    $('#myModalContent').html(result);
                    bindFormAdd(dialog);
                }
            }
        });
        return false;
    });
}

$(function () {
    $.ajaxSetup({ cache: false });

    $("a[data-modal]").on("click", function (e) {

        $('#myModalContent').load(this.href, function () {
            $('#myModal').modal({
                keyboard: true
            }, 'show');
            bindFormAdd(this);
        });
        return false;
    });

    //$("cBookID").change(function () {
    //    alert("ok");
        //var Id = $('select#cBookID option:selected').val();
        //var VoucherNo = $('#Voucher').val();
        //var Date = $('#VDate').val();

        //$.ajax({
        //    type: "post",
        //    url: "/SingleVoucher/GetPartyBalance",
        //    data: { Id: Id, VoucherNo: VoucherNo, Date: Date },
        //    datatype: "json",
        //    cache: false,
        //    success: function (data) {
        //        $('#WAmount').val(data);
        //    },
        //    failure: function (data) {
        //        alert('error occured');
        //    }

        //});
        //settotal();
    //});

});







