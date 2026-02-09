//$('#cItemID').change(function () {
//    var ItemID = $(this).val();
//    var CompanyID = $('select#CompanyID option:selected').val();

//    $.ajax({
//        type: "post",
//        url: "/FifoStockList/GetItemData",
//        data: { ItemID: ItemID, CompanyID: CompanyID },
//        datatype: "json",
//        cache: false,
//        success: function (data) {

//            $("#cBrandID").empty();
//            $.each(data, function (i, d) {

//                $("#cBrandID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

//                $('#Packing').val(d.Packing);
//            });
//            $("#cBrandID").selectpicker('refresh');
//        },
//        failure: function (data) {
//            alert('error occured');
//        }

//    });
//});


$('#cItemID').change(function () {
    //alert("go");
    var ItemID = $(this).val();
    var CompanyID = $('select#CompanyID option:selected').val();
    var BrandID = $('select#cBrandID option:selected').val();
    var QualityID = $('select#cQualityID option:selected').val();
    var SizeID = $('select#cSizeID option:selected').val();

    $.ajax({
        type: "post",
        url: "/FifoStockList/GetStockLocation",
        data: { ItemID: ItemID, BrandID: BrandID, QualityID: QualityID, SizeID: SizeID, CompanyID: CompanyID },
        datatype: "json",
        cache: false,
        success: function (data) {

            //$("#cBrandID").empty();
            //$.each(data, function (i, d) {

            //    $("#cBrandID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

              
            //});
            //$("#cBrandID").selectpicker('refresh');
            //alert("go");
            $("#cLocationID").empty();
            $.each(data, function (i, d) {

                $("#cLocationID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

                $('#Packing').val(d.Packing);
                //$('#Rate').val(d.SRate);
                
            });
            $("#cLocationID").selectpicker('refresh');
        },
        failure: function (data) {
            alert('error occured');
        }

    });
});


$('#cUItemID').change(function () {
    //alert("go");
    var ItemID = $(this).val();
    var CompanyID = $('select#CompanyID option:selected').val();
    var BrandID = $('select#cBrandID option:selected').val();
    var QualityID = $('select#cQualityID option:selected').val();
    var SizeID = $('select#cSizeID option:selected').val();
    var UserID = $('#UserID').val();
    $.ajax({
        type: "post",
        url: "/FifoStockList/GetStockUserLocation",
        data: { ItemID: ItemID, BrandID: BrandID, QualityID: QualityID, SizeID: SizeID, CompanyID: CompanyID, UserID: UserID },
        datatype: "json",
        cache: false,
        success: function (data) {

            //$("#cBrandID").empty();
            //$.each(data, function (i, d) {

            //    $("#cBrandID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");


            //});
            //$("#cBrandID").selectpicker('refresh');
            //alert("go");
            $("#cLocationID").empty();
            $.each(data, function (i, d) {

                $("#cLocationID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

                $('#Packing').val(d.Packing);
                //$('#Rate').val(d.SRate);

            });
            $("#cLocationID").selectpicker('refresh');
        },
        failure: function (data) {
            alert('error occured');
        }

    });
});
$('#cBrandID').change(function () {
    var BrandID = $(this).val();
    var ItemID = $('select#cItemID option:selected').val();
    $.ajax({
        type: "post",
        url: "/FifoStockList/GetStockQuality",
        data: { ItemID: ItemID, BrandID: BrandID },
        datatype: "json",
        cache: false,
        success: function (data) {

            $("#cQualityID").empty();
            $.each(data, function (i, d) {

                $("#cQualityID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

            });
            $("#cQualityID").selectpicker('refresh');
        },
        failure: function (data) {
            alert('error occured');
        }

    });
});

$('#cQualityID').change(function () {
    var QualityID = $(this).val();
    var ItemID = $('select#cItemID option:selected').val();
    var BrandID = $('select#cBrandID option:selected').val();
    $.ajax({
        type: "post",
        url: "/FifoStockList/GetStockSize",
        data: { ItemID: ItemID, BrandID: BrandID, QualityID: QualityID },
        datatype: "json",
        cache: false,
        success: function (data) {

            $("#cSizeID").empty();
            $.each(data, function (i, d) {

                $("#cSizeID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

            });
            $("#cSizeID").selectpicker('refresh');
        },
        failure: function (data) {
            alert('error occured');
        }

    });
});

$('#cSizeID').change(function () {
    var SizeID = $(this).val();
    var CompanyID = $('select#CompanyID option:selected').val();
    var ItemID = $('select#cItemID option:selected').val();
    var BrandID = $('select#cBrandID option:selected').val();
    var QualityID = $('select#cQualityID option:selected').val();
    $.ajax({
        type: "post",
        url: "/FifoStockList/GetStockLocation",
        data: { ItemID: ItemID, BrandID: BrandID, QualityID: QualityID, SizeID: SizeID, CompanyID: CompanyID },
        datatype: "json",
        cache: false,
        success: function (data) {

            $("#cLocationID").empty();
            $.each(data, function (i, d) {

                $("#cLocationID").append("<option value='" + d.ID + "'>" + d.Name + "</option>");

            });
            $("#cLocationID").selectpicker('refresh');
        },
        failure: function (data) {
            alert('error occured');
        }

    });
});

$('#cLocationID').change(function () {
    var LocationID = $(this).val();
    var ItemID = $('select#cItemID option:selected').val();
    var BrandID = $('select#cBrandID option:selected').val();
    var QualityID = $('select#cQualityID option:selected').val();
    var SizeID = $('select#cSizeID option:selected').val();
    $.ajax({
        type: "post",
        url: "/FifoStockList/GetStockSetQnty",
        data: { ItemID: ItemID, BrandID: BrandID, QualityID: QualityID, SizeID: SizeID, LocationID: LocationID },
        datatype: "json",
        cache: false,
        success: function (data) {


            $.each(data, function (i, d) {

                $('#Pcs').val(d.Pcs);
                $('#Quantity').val(d.Qnty);

            });

        },
        failure: function (data) {
            alert('error occured');
        }

    });
});
